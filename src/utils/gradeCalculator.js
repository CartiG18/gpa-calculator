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
  if (typeof grade === 'number') {
    return grade >= 90 ? 4.0 :
           grade >= 80 ? 3.0 :
           grade >= 70 ? 2.0 :
           grade >= 60 ? 1.0 : 0.0;
  } else if (typeof grade === 'string' && LETTER_GRADES[grade.toUpperCase()]) {
    return LETTER_GRADES[grade.toUpperCase()];
  }
  return null;
};