import React from 'react';
import './VinForm.css';

const VinForm = ({ vin, setVin, loading, onSubmit }) => {
  const handleChange = (e) => {
    setVin(e.target.value.toUpperCase());
  };

  return (
    <form className="vin-form" onSubmit={onSubmit}>
      <input
        type="text"
        className="vin-input"
        placeholder="Введите VIN - номер"
        value={vin}
        onChange={handleChange}
        maxLength="17"
        required
        disabled={loading}
      />
      <button
        type="submit"
        className="vin-button">Проверить авто
      </button>
    </form>
  );
};

export default VinForm;