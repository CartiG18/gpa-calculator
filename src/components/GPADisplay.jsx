import React from 'react';
import '../styles/GPADisplay.css';
import { calculateGPA } from '../utils/gradeCalculator';

const GPADisplay = ({ courses }) => {
  const gpa = calculateGPA(courses);

  return (
    <div className="gpa-display">
      <h2>Your GPA: {gpa}</h2>
    </div>
  );
};

export default GPADisplay;