import React from 'react';
import './VinForm.css';

const VinForm = ({ vin, setVin, loading, onSubmit }) => {
  return (
    <form onSubmit={onSubmit} className="vin-form">
      <input
        type="text"
        className="vin-input"
        placeholder="Введите VIN - номер"
        value={vin}
        onChange={(e) => setVin(e.target.value.toUpperCase())}
        maxLength="17"
        required
      />
      <button type="submit" className="vin-button" disabled={loading}>
        {loading ? 'Загрузка...' : 'Проверить авто'}
      </button>
    </form>
  );
};
export default VinForm;