import React from 'react';

const SelectDropdown = ({ value, onChange, options = [] }) => {
  return (
    <select
      className="select-input"
      value={value}
      onChange={(e) => onChange && onChange(e.target.value)}
    >
      {options.map((opt) => (
        <option key={opt.value || opt} value={opt.value || opt}>
          {opt.label || opt}
        </option>
      ))}
    </select>
  );
};

export default SelectDropdown;
