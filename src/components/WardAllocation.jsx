import React, { useState, useEffect } from 'react';
import WardSection from './WardSection';
import PatientAssignmentModal from './PatientAssignmentModal';
import { wardsData, unassignedPatients as initialUnassignedPatients } from '../data/wardData';
import '../styles/WardAllocation.css';

export default function WardAllocation() {
  const [wardData, setWardData] = useState(wardsData);
  const [unassignedPatients, setUnassignedPatients] = useState(initialUnassignedPatients);
  const [expandedWard, setExpandedWard] = useState('W001');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedWard, setSelectedWard] = useState(null);
  const [selectedBed, setSelectedBed] = useState(null);

  const handleSelectBed = (wardId, bedId) => {
    setSelectedWard(wardId);
    setSelectedBed({ id: bedId });
    setIsModalOpen(true);
  };

  const handleAssignPatient = (wardId, bedId, patient) => {
    setWardData(prevWardData =>
      prevWardData.map(ward =>
        ward.id === wardId
          ? {
              ...ward,
              beds: ward.beds.map(bed =>
                bed.id === bedId
                  ? { ...bed, status: 'occupied', patient: { name: patient.name, admissionDate: new Date().toISOString().split('T')[0] } }
                  : bed
              ),
              availableBeds: ward.availableBeds - 1
            }
          : ward
      )
    );

    setUnassignedPatients(prevPatients =>
      prevPatients.filter(p => p.id !== patient.id)
    );
  };

  const handleToggleExpand = (wardId) => {
    setExpandedWard(expandedWard === wardId ? null : wardId);
  };

  const totalAvailableBeds = wardData.reduce((sum, ward) => sum + ward.availableBeds, 0);
  const totalOccupiedBeds = wardData.reduce((sum, ward) => sum + (ward.totalBeds - ward.availableBeds), 0);
  const totalBeds = wardData.reduce((sum, ward) => sum + ward.totalBeds, 0);

  return (
    <div className="ward-allocation">
      <header className="allocation-header">
        <h1>Ward & Bed Management</h1>
        <p className="subtitle">Hospital Bed Allocation System</p>
      </header>

      <div className="statistics">
        <div className="stat-card">
          <div className="stat-icon">🛏️</div>
          <div className="stat-info">
            <h3>Total Beds</h3>
            <p className="stat-number">{totalBeds}</p>
          </div>
        </div>
        <div className="stat-card available">
          <div className="stat-icon">✓</div>
          <div className="stat-info">
            <h3>Available</h3>
            <p className="stat-number">{totalAvailableBeds}</p>
          </div>
        </div>
        <div className="stat-card occupied">
          <div className="stat-icon">👤</div>
          <div className="stat-info">
            <h3>Occupied</h3>
            <p className="stat-number">{totalOccupiedBeds}</p>
          </div>
        </div>
        <div className="stat-card pending">
          <div className="stat-icon">⏳</div>
          <div className="stat-info">
            <h3>Pending Patients</h3>
            <p className="stat-number">{unassignedPatients.length}</p>
          </div>
        </div>
      </div>

      <div className="wards-container">
        {wardData.map((ward) => (
          <WardSection
            key={ward.id}
            ward={ward}
            onSelectBed={handleSelectBed}
            expandedWard={expandedWard}
            onToggleExpand={handleToggleExpand}
          />
        ))}
      </div>

      <PatientAssignmentModal
        isOpen={isModalOpen}
        selectedBed={selectedBed}
        selectedWard={selectedWard}
        unassignedPatients={unassignedPatients}
        onAssignPatient={handleAssignPatient}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedWard(null);
          setSelectedBed(null);
        }}
        wardData={wardData}
      />

      {unassignedPatients.length > 0 && (
        <div className="unassigned-patients">
          <h3>Pending Patient Assignments</h3>
          <div className="patient-list">
            {unassignedPatients.map((patient) => (
              <div key={patient.id} className="patient-card">
                <div className="patient-details">
                  <p className="patient-name">{patient.name}</p>
                  <p className="patient-info">Age: {patient.age} | {patient.condition}</p>
                </div>
                <span className="badge-pending">Awaiting Bed</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
