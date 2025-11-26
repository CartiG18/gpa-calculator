import React from 'react';
import '../styles/CourseList.css';

const CourseList = ({ courses, onDelete }) => {
  return (
    <div className="course-list">
      {courses.length === 0 ? (
        <p>No courses added yet.</p>
      ) : (
        <ul>
          {courses.map((course) => (
            <li key={course.id} className="course-item">
              <span>
                {course.courseName} - {course.grade} - {course.credits} credits
              </span>
              <button onClick={() => onDelete(course.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CourseList;