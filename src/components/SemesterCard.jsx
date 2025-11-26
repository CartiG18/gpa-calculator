import React from 'react';
import '../styles/SemesterCard.css';
import { calculateGPA } from '../utils/gradeCalculator';
import CourseList from './CourseList';

const SemesterCard = ({
  semester,
  onDeleteSemester,
  onDeleteCourse,
}) => {
  const gpa = calculateGPA(semester.courses);

  return (
    <div className="semester-card">
      <div className="semester-header">
        <h2>{semester.name}</h2>
        <button onClick={() => onDeleteSemester(semester.id)}>
          Delete Semester
        </button>
      </div>
      <CourseList
        courses={semester.courses}
        onDelete={(courseId) => onDeleteCourse(semester.id, courseId)}
      />
      <div className="gpa-display">
        <strong>GPA: {gpa}</strong>
      </div>
    </div>
  );
};

export default SemesterCard;