import React from 'react';
import { calculateGPA } from '../utils/gradeCalculator';
import '../styles/Dashboard.css';

const Dashboard = ({ schools, onSelectSchool, onAddSchool, onDeleteSchool }) => {
  return (
    <div className="dashboard">
      <h2>My Academic Profile</h2>
      <div className="school-cards">
        {schools.map(school => {
            const allCourses = school.semesters.flatMap(s => s.courses);
            const gpa = calculateGPA(allCourses);
            return (
                <div 
                  key={school.id} 
                  className="school-card" 
                  style={{ borderTop: `5px solid ${school.color}` }}
                  onClick={() => onSelectSchool(school.id)}
                >
                    <button 
                        className="delete-school-btn"
                        onClick={(e) => {
                            e.stopPropagation();
                            onDeleteSchool(school.id);
                        }}
                        title="Delete School"
                    >
                        ×
                    </button>
                    <h3>{school.name}</h3>
                    <p className="school-type">{school.type}</p>
                    <div className="school-gpa">
                        <span className="label">GPA</span>
                        <span className="value">{gpa}</span>
                    </div>
                </div>
            );
        })}
        <div className="school-card add-card" onClick={onAddSchool}>
            <div className="plus-icon">+</div>
            <p>Add School</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;