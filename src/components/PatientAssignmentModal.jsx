import React, { useState } from 'react';
import '../styles/PatientAssignmentModal.css';

export default function PatientAssignmentModal({
  isOpen,
  selectedBed,
  selectedWard,
  unassignedPatients,
  onAssignPatient,
  onClose,
  wardData
}) {
  const [selectedPatient, setSelectedPatient] = useState(null);

  const handleAssign = () => {
    if (selectedPatient && selectedWard && selectedBed) {
      onAssignPatient(selectedWard, selectedBed.id, selectedPatient);
      setSelectedPatient(null);
      onClose();
    }
  };

  if (!isOpen || !selectedWard || !selectedBed) return null;

  const ward = wardData.find(w => w.id === selectedWard);
  const bed = ward?.beds.find(b => b.id === selectedBed.id);

  return (
    <>
      <div className="modal-overlay" onClick={onClose} />
      <div className="modal-content">
        <div className="modal-header">
          <h2>Assign Patient to Bed</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          <div className="bed-info">
            <h3>{ward?.name}</h3>
            <p className="bed-detail">Bed Number: <strong>{bed?.bedNumber}</strong></p>
          </div>

          <div className="patient-selection">
            <label htmlFor="patient-select">Select Patient:</label>
            <select
              id="patient-select"
              value={selectedPatient?.id || ''}
              onChange={(e) => {
                const patient = unassignedPatients.find(p => p.id === e.target.value);
                setSelectedPatient(patient);
              }}
              className="patient-select"
            >
              <option value="">-- Choose a patient --</option>
              {unassignedPatients.map((patient) => (
                <option key={patient.id} value={patient.id}>
                  {patient.name} - {patient.condition} (Age: {patient.age})
                </option>
              ))}
            </select>
          </div>

          {selectedPatient && (
            <div className="patient-info">
              <h4>Patient Details</h4>
              <p><strong>Name:</strong> {selectedPatient.name}</p>
              <p><strong>Age:</strong> {selectedPatient.age} years</p>
              <p><strong>Condition:</strong> {selectedPatient.condition}</p>
            </div>
          )}
        </div>

        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>Cancel</button>
          <button
            className="btn-assign"
            onClick={handleAssign}
            disabled={!selectedPatient}
          >
            Assign Patient
          </button>
        </div>
      </div>
    </>
  );
}
