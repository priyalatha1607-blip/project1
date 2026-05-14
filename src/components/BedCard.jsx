import React from 'react';
import '../styles/BedCard.css';

export default function BedCard({ bed, wardId, onSelectBed }) {
  const getStatusClass = (status) => {
    switch (status) {
      case 'occupied':
        return 'status-occupied';
      case 'available':
        return 'status-available';
      case 'maintenance':
        return 'status-maintenance';
      default:
        return '';
    }
  };

  const handleClick = () => {
    if (bed.status === 'available') {
      onSelectBed(wardId, bed.id);
    }
  };

  return (
    <div
      className={`bed-card ${getStatusClass(bed.status)} ${bed.status === 'available' ? 'clickable' : ''}`}
      onClick={handleClick}
    >
      <div className="bed-header">
        <span className="bed-number">{bed.bedNumber}</span>
        <span className={`bed-status ${bed.status}`}>{bed.status}</span>
      </div>
      {bed.patient ? (
        <div className="bed-patient">
          <p className="patient-name">{bed.patient.name}</p>
          <p className="patient-admission">
            Admitted: {new Date(bed.patient.admissionDate).toLocaleDateString()}
          </p>
        </div>
      ) : bed.status === 'available' ? (
        <div className="bed-empty">
          <p>Click to assign patient</p>
        </div>
      ) : (
        <div className="bed-maintenance">
          <p>Under Maintenance</p>
        </div>
      )}
    </div>
  );
}
