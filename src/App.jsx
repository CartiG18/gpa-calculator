import { useState, useEffect } from 'react';
import { auth, db, googleProvider } from './firebase';
import { signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
import useLocalStorage from './hooks/useLocalStorage';
import Header from './components/Header';
import CourseInput from './components/CourseInput';
import SemesterList from './components/SemesterList';
import GPADisplay from './components/GPADisplay';
import SchoolSelector from './components/SchoolSelector';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // "Schools" is the new top-level data structure
  const [localSchools, setLocalSchools] = useLocalStorage('schools', []);
  const [dbSchools, setDbSchools] = useState([]);
  
  // Track which school is currently selected. Null means "Dashboard" view.
  const [currentSchoolId, setCurrentSchoolId] = useState(null);
  // Helper state to trigger add modal from dashboard
  const [showAddSchoolModal, setShowAddSchoolModal] = useState(false);

  // Helper to generate a default school object
  const createDefaultSchool = (semesters = []) => ({
    id: crypto.randomUUID(),
    name: "My University",
    type: "University",
    color: "#4CAF50",
    semesters: semesters
  });

  // Local Storage Migration (One-time check on mount)
  useEffect(() => {
    const legacySemesters = window.localStorage.getItem('semesters');
    if (legacySemesters) {
      try {
        const parsedSemesters = JSON.parse(legacySemesters);
        if (parsedSemesters.length > 0) {
          const newSchool = createDefaultSchool(parsedSemesters);
          setLocalSchools([newSchool]);
          window.localStorage.removeItem('semesters');
        }
      } catch (e) {
        console.error("Migration failed", e);
      }
    }
  }, []);

  // Auth State Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Firestore Listener & DB Migration
  useEffect(() => {
    if (user) {
      const userRef = doc(db, 'users', user.uid);
      const unsubscribe = onSnapshot(userRef, (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data();
          // Check for legacy "semesters" field
          if (data.semesters && !data.schools) {
            const newSchool = createDefaultSchool(data.semesters);
            const newSchools = [newSchool];
            setDbSchools(newSchools);
            // Update DB to new structure
            setDoc(userRef, { schools: newSchools, semesters: null }); 
          } else {
            setDbSchools(data.schools || []);
          }
        } else {
          // New user or empty DB: check if we have local schools to upload
          if (localSchools.length > 0) {
             setDoc(userRef, { schools: localSchools });
          } else {
             // Totally new user, init with empty schools list
             setDoc(userRef, { schools: [] });
          }
        }
      });
      return () => unsubscribe();
    }
  }, [user]);

  // Unified schools list
  const schools = user ? dbSchools : localSchools;

  // Derived state for current school
  const currentSchool = schools.find(s => s.id === currentSchoolId) || null;
  const semesters = currentSchool ? currentSchool.semesters : [];

  // Unified setter for schools
  const setSchools = (newStateOrFunction) => {
    if (user) {
      let newSchools;
      if (typeof newStateOrFunction === 'function') {
        newSchools = newStateOrFunction(schools);
      } else {
        newSchools = newStateOrFunction;
      }
      setDoc(doc(db, 'users', user.uid), { schools: newSchools });
    } else {
      setLocalSchools(newStateOrFunction);
    }
  };

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setDbSchools([]);
      setCurrentSchoolId(null);
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  const addSemester = (newSemester) => {
    if (!currentSchoolId) return;

    setSchools((prevSchools) => {
      return prevSchools.map(school => {
        if (school.id === currentSchoolId) {
          const existingSemesterIndex = school.semesters.findIndex(
            (sem) => sem.name === newSemester.name
          );

          let updatedSemesters = [...school.semesters];
          if (existingSemesterIndex !== -1) {
            updatedSemesters[existingSemesterIndex].courses.push(...newSemester.courses);
          } else {
            updatedSemesters.push(newSemester);
          }
          return { ...school, semesters: updatedSemesters };
        }
        return school;
      });
    });
  };

  const deleteSemester = (semesterId) => {
    if (!currentSchoolId) return;

    setSchools((prevSchools) => 
      prevSchools.map(school => {
        if (school.id === currentSchoolId) {
          return {
            ...school,
            semesters: school.semesters.filter(sem => sem.id !== semesterId)
          };
        }
        return school;
      })
    );
  };

  const deleteCourse = (semesterId, courseId) => {
    if (!currentSchoolId) return;

    setSchools((prevSchools) => 
      prevSchools.map(school => {
        if (school.id === currentSchoolId) {
          return {
            ...school,
            semesters: school.semesters.map(sem => {
              if (sem.id === semesterId) {
                return {
                  ...sem,
                  courses: sem.courses.filter(c => c.id !== courseId)
                };
              }
              return sem;
            })
          };
        }
        return school;
      })
    );
  };

  const addSchool = ({ name, type, color }) => {
    const newSchool = {
      id: crypto.randomUUID(),
      name,
      type,
      color,
      semesters: []
    };
    setSchools(prev => [...prev, newSchool]);
    setCurrentSchoolId(newSchool.id);
    setShowAddSchoolModal(false);
  };

  const deleteSchool = async (schoolId) => {
    if (!window.confirm("Are you sure you want to delete this school? This action cannot be undone.")) {
      return;
    }

    const schoolToDelete = schools.find(s => s.id === schoolId);

    if (user && schoolToDelete) {
        // Backup to Firestore
        try {
            const backupRef = doc(db, `users/${user.uid}/deletedSchools/${Date.now()}_${schoolId}`);
            await setDoc(backupRef, schoolToDelete);
        } catch (e) {
            console.error("Error backing up school:", e);
        }
    }

    setSchools(prev => prev.filter(s => s.id !== schoolId));
    if (currentSchoolId === schoolId) {
        setCurrentSchoolId(null);
    }
  };

  const allCourses = semesters.flatMap((semester) => semester.courses);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="App" style={{ '--primary-color': currentSchool?.color || '#4CAF50' }}>
      <Header user={user} handleLogin={handleLogin} handleLogout={handleLogout} />
      
      <SchoolSelector 
        schools={schools}
        currentSchoolId={currentSchoolId}
        setCurrentSchoolId={setCurrentSchoolId}
        addSchool={addSchool}
        forceShowModal={showAddSchoolModal}
        setForceShowModal={setShowAddSchoolModal}
      />

      {currentSchool ? (
        <>
          <div className="back-to-dashboard">
            <button onClick={() => setCurrentSchoolId(null)}>← Back to Dashboard</button>
          </div>
          <CourseInput addSemester={addSemester} />
          <SemesterList
            semesters={semesters}
            onDeleteSemester={deleteSemester}
            onDeleteCourse={deleteCourse}
          />
          <GPADisplay courses={allCourses} />
        </>
      ) : (
        <Dashboard 
            schools={schools} 
            onSelectSchool={setCurrentSchoolId} 
            onAddSchool={() => setShowAddSchoolModal(true)}
            onDeleteSchool={deleteSchool}
        />
      )}
    </div>
  );
}

export default App;