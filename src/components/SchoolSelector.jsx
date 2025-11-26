import React, { useState, useEffect } from 'react';
import '../styles/SchoolSelector.css';

const SchoolSelector = ({ 
  schools, 
  currentSchoolId, 
  setCurrentSchoolId, 
  addSchool,
  forceShowModal,
  setForceShowModal 
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newSchoolType, setNewSchoolType] = useState('University');
  const [newSchoolName, setNewSchoolName] = useState('');
  const [newSchoolColor, setNewSchoolColor] = useState('#2196F3'); // Default Blue
  
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Sync external modal control
  useEffect(() => {
    if (forceShowModal) {
      setIsAdding(true);
    }
  }, [forceShowModal]);

  const handleCloseModal = () => {
    setIsAdding(false);
    if (setForceShowModal) setForceShowModal(false);
  };

  const colors = [
    '#F44336', // Red
    '#E91E63', // Pink
    '#9C27B0', // Purple
    '#673AB7', // Deep Purple
    '#3F51B5', // Indigo
    '#2196F3', // Blue
    '#03A9F4', // Light Blue
    '#00BCD4', // Cyan
    '#009688', // Teal
    '#4CAF50', // Green
    '#8BC34A', // Light Green
    '#CDDC39', // Lime
    '#FFEB3B', // Yellow
    '#FFC107', // Amber
    '#FF9800', // Orange
    '#FF5722', // Deep Orange
    '#795548', // Brown
    '#607D8B', // Blue Grey
  ];

  useEffect(() => {
    const fetchUniversities = async () => {
      if (newSchoolType === 'University' && newSchoolName.length > 2) {
        try {
          const response = await fetch(`http://universities.hipolabs.com/search?country=United+States&name=${newSchoolName}`);
          const data = await response.json();
          setSuggestions(data.slice(0, 5)); // Limit to 5 suggestions
          setShowSuggestions(true);
        } catch (error) {
          console.error("Error fetching universities:", error);
        }
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    };

    const timerId = setTimeout(fetchUniversities, 300);
    return () => clearTimeout(timerId);
  }, [newSchoolName, newSchoolType]);

  const handleSelectSuggestion = (name) => {
    setNewSchoolName(name);
    setShowSuggestions(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!newSchoolName) return;

    addSchool({
      name: newSchoolName,
      type: newSchoolType,
      color: newSchoolColor
    });

    handleCloseModal();
    setNewSchoolName('');
    setNewSchoolType('University');
    setNewSchoolColor('#2196F3');
    setSuggestions([]);
  };

  if (isAdding) {
    return (
      <div className="school-selector-modal">
        <div className="school-selector-content">
          <h3>Add New School</h3>
          
          <div className="type-selector">
            <label>
              <input 
                type="radio" 
                name="type" 
                value="University" 
                checked={newSchoolType === 'University'} 
                onChange={(e) => setNewSchoolType(e.target.value)} 
              />
              University
            </label>
            <label>
              <input 
                type="radio" 
                name="type" 
                value="High School" 
                checked={newSchoolType === 'High School'} 
                onChange={(e) => setNewSchoolType(e.target.value)} 
              />
              High School
            </label>
          </div>

          <div className="input-wrapper" style={{ position: 'relative' }}>
            <input 
              type="text" 
              placeholder={newSchoolType === 'University' ? "Search University..." : "Enter High School Name"} 
              value={newSchoolName}
              onChange={(e) => setNewSchoolName(e.target.value)}
              className="school-name-input"
              autoComplete="off"
            />
            {showSuggestions && suggestions.length > 0 && (
              <ul className="suggestions-list">
                {suggestions.map((uni, index) => (
                  <li key={index} onClick={() => handleSelectSuggestion(uni.name)}>
                    {uni.name}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="color-picker">
            <p>Choose Theme Color:</p>
            <div className="color-options">
              {colors.map(color => (
                <div 
                  key={color} 
                  className={`color-circle ${newSchoolColor === color ? 'selected' : ''}`}
                  style={{ backgroundColor: color }}
                  onClick={() => setNewSchoolColor(color)}
                />
              ))}
            </div>
          </div>

          <div className="actions">
            <button onClick={handleCloseModal} className="cancel-btn">Cancel</button>
            <button onClick={handleSave} className="save-btn">Save</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="school-selector-bar">
      <select 
        value={currentSchoolId || ''} 
        onChange={(e) => setCurrentSchoolId(e.target.value || null)}
        className="school-dropdown"
      >
        <option value="">Dashboard (All Schools)</option>
        {schools.map(s => (
          <option key={s.id} value={s.id}>{s.name}</option>
        ))}
      </select>
      <button onClick={() => setIsAdding(true)} className="add-school-btn">+ Add School</button>
    </div>
  );
};

export default SchoolSelector;