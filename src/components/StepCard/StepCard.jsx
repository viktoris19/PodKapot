import React from 'react';
import './StepCard.css';

const StepCard = ({ number, title, description }) => {
  return (
    <div className="step">
      <div className="step-icon">{number}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default StepCard;