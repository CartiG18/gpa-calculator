# GPA Calculator

This GPA Calculator is a React application that allows users to input their courses along with grades and credits, and calculates the approximate Grade Point Average (GPA). The application supports historical semesters, enabling users to track their academic performance over time.

## Features

- Input courses with percent or letter grades and credits.
- Calculate GPA based on entered courses.
- Manage multiple semesters and view historical data.
- Aesthetic and professional user interface.

## Project Structure

```
gpa-calculator
├── src
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   ├── components
│   │   ├── CourseInput.jsx
│   │   ├── CourseList.jsx
│   │   ├── SemesterCard.jsx
│   │   ├── SemesterList.jsx
│   │   ├── GPADisplay.jsx
│   │   └── Header.jsx
│   ├── utils
│   │   ├── gradeCalculator.js
│   │   └── constants.js
│   ├── hooks
│   │   └── useLocalStorage.js
│   └── styles
│       ├── CourseInput.css
│       ├── CourseList.css
│       ├── SemesterCard.css
│       ├── GPADisplay.css
│       └── Header.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd gpa-calculator
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage

1. Start the development server:
   ```
   npm run dev
   ```
2. Open your browser and go to `http://localhost:3000` to view the application.
3. Enter your courses, grades, and credits to calculate your GPA.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License.