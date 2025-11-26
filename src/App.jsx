import useLocalStorage from './hooks/useLocalStorage';
import Header from './components/Header';
import CourseInput from './components/CourseInput';
import SemesterList from './components/SemesterList';
import GPADisplay from './components/GPADisplay';
import './App.css';

function App() {
  const [semesters, setSemesters] = useLocalStorage('semesters', []);

  const addSemester = (newSemester) => {
    setSemesters((prevSemesters) => {
      const existingSemesterIndex = prevSemesters.findIndex(
        (semester) => semester.name === newSemester.name
      );

      if (existingSemesterIndex !== -1) {
        const updatedSemesters = [...prevSemesters];
        updatedSemesters[existingSemesterIndex].courses.push(
          ...newSemester.courses
        );
        return updatedSemesters;
      } else {
        return [...prevSemesters, newSemester];
      }
    });
  };

  const deleteSemester = (semesterId) => {
    setSemesters((prevSemesters) =>
      prevSemesters.filter((semester) => semester.id !== semesterId)
    );
  };

  const deleteCourse = (semesterId, courseId) => {
    setSemesters((prevSemesters) =>
      prevSemesters.map((semester) => {
        if (semester.id === semesterId) {
          return {
            ...semester,
            courses: semester.courses.filter((course) => course.id !== courseId),
          };
        }
        return semester;
      })
    );
  };

  const allCourses = semesters.flatMap((semester) => semester.courses);

  return (
    <div className="App">
      <Header />
      <CourseInput addSemester={addSemester} />
      <SemesterList
        semesters={semesters}
        onDeleteSemester={deleteSemester}
        onDeleteCourse={deleteCourse}
      />
      <GPADisplay courses={allCourses} />
    </div>
  );
}

export default App;