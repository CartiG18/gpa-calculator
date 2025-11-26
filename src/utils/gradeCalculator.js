import { LETTER_GRADES } from './constants';

export const calculateGPA = (courses) => {
  let totalPoints = 0;
  let totalCredits = 0;

  courses.forEach(course => {
    const { grade, credits } = course;
    const gradePoints = convertGradeToPoints(grade);
    
    if (gradePoints !== null) {
      totalPoints += gradePoints * credits;
      totalCredits += credits;
    }
  });

  return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : 0;
};

const convertGradeToPoints = (grade) => {
  // Check if input is a number or a numeric string
  const numericGrade = parseFloat(grade);
  if (!isNaN(numericGrade)) {
    return numericGrade >= 93 ? 4.0 :
           numericGrade >= 90 ? 3.7 :
           numericGrade >= 87 ? 3.3 :
           numericGrade >= 83 ? 3.0 :
           numericGrade >= 80 ? 2.7 :
           numericGrade >= 77 ? 2.3 :
           numericGrade >= 73 ? 2.0 :
           numericGrade >= 70 ? 1.7 :
           numericGrade >= 67 ? 1.3 :
           numericGrade >= 60 ? 1.0 : 0.0;
  } 
  
  if (typeof grade === 'string' && LETTER_GRADES[grade.toUpperCase()]) {
    return LETTER_GRADES[grade.toUpperCase()];
  }
  return null;
};