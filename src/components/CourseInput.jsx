import React, { useState } from 'react';
import '../styles/CourseInput.css';

const CourseInput = ({ addSemester }) => {
  const [semesterName, setSemesterName] = useState('');
  const [courseName, setCourseName] = useState('');
  const [grade, setGrade] = useState('');
  const [credits, setCredits] = useState('');
  const [error, setError] = useState(''); // New state for error messages

  const handleSubmit = (e) => {
    e.preventDefault();
        if (semesterName && courseName && grade && credits) {
          setError(''); // Clear any previous error
          const newCourse = {
            id: crypto.randomUUID(),
            courseName,
            grade,
            credits: Number(credits),
          };
          addSemester({
            id: crypto.randomUUID(),
            name: semesterName,
            courses: [newCourse],
          });
          setCourseName('');
          setGrade('');
          setCredits('');
        } else {
          setError('Please fill in all fields'); // Set error message
        }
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
      <input
        type="text"
        placeholder="Course Name"
        value={courseName}
        onChange={(e) => setCourseName(e.target.value)}
        required
      />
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