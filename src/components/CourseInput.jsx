import React, { useState } from 'react';
import '../styles/CourseInput.css';
import { LETTER_GRADES } from '../utils/constants';
import { COURSE_CATALOG } from '../data/mockCatalog';

const CourseInput = ({ addSemester }) => {
  const [semesterName, setSemesterName] = useState('');
  const [courseName, setCourseName] = useState('');
  const [grade, setGrade] = useState('');
  const [credits, setCredits] = useState('');
  const [error, setError] = useState(''); 
  
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleCourseNameChange = (e) => {
    const value = e.target.value;
    setCourseName(value);
    
    if (value.length > 1) {
      const filtered = COURSE_CATALOG.filter(c => 
        c.code.toLowerCase().includes(value.toLowerCase()) || 
        c.title.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered.slice(0, 5));
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const handleSelectCourse = (course) => {
    setCourseName(`${course.code}: ${course.title}`);
    setCredits(course.credits);
    setShowSuggestions(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!semesterName || !courseName || !grade || !credits) {
      setError('Please fill in all fields');
      return;
    }

    const numCredits = Number(credits);
    if (isNaN(numCredits) || numCredits <= 0) {
      setError('Credits must be a positive number');
      return;
    }

    const numericGrade = parseFloat(grade);
    const isNumeric = !isNaN(numericGrade);
    const isValidLetter = !!LETTER_GRADES[grade.toUpperCase()];

    if (!isNumeric && !isValidLetter) {
      setError('Invalid grade. Enter a number (0-100) or a letter grade (A, A-, B+, etc.)');
      return;
    }

    if (isNumeric && (numericGrade < 0 || numericGrade > 100)) {
      setError('Grade percentage must be between 0 and 100');
      return;
    }

    const newCourse = {
      id: crypto.randomUUID(),
      courseName,
      grade,
      credits: numCredits,
    };
    addSemester({
      id: crypto.randomUUID(),
      name: semesterName,
      courses: [newCourse],
    });
    setCourseName('');
    setGrade('');
    setCredits('');
  };

  return (
    <form className="course-input" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Semester Name"
        value={semesterName}
        onChange={(e) => setSemesterName(e.target.value)}
        required
      />
      
      <div className="course-search-wrapper" style={{ position: 'relative' }}>
        <input
          type="text"
          placeholder="Course Name (e.g. CS 101)"
          value={courseName}
          onChange={handleCourseNameChange}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          required
        />
        {showSuggestions && suggestions.length > 0 && (
          <ul className="course-suggestions">
            {suggestions.map((course, index) => (
              <li key={index} onClick={() => handleSelectCourse(course)}>
                <strong>{course.code}</strong>: {course.title}
              </li>
            ))}
          </ul>
        )}
      </div>

      <input
        type="text"
        placeholder="Grade (percent or letter)"
        value={grade}
        onChange={(e) => setGrade(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Credits"
        value={credits}
        onChange={(e) => setCredits(e.target.value)}
        required
      />
      <button type="submit">Add Course</button>
      {error && <p className="error-message">{error}</p>}
    </form>
  );
};

export default CourseInput;