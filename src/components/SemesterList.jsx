import React from 'react';
import SemesterCard from './SemesterCard';

const SemesterList = ({ semesters, onDeleteSemester, onDeleteCourse }) => {
  return (
    <div className="semester-list">
      {semesters.length === 0 ? (
        <p>No semesters added yet.</p>
      ) : (
        semesters.map((semester) => (
          <SemesterCard
            key={semester.id}
            semester={semester}
            onDeleteSemester={onDeleteSemester}
            onDeleteCourse={onDeleteCourse}
          />
        ))
      )}
    </div>
  );
};

export default SemesterList;