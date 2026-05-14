import React from 'react';
import BedCard from './BedCard';
import '../styles/WardSection.css';

export default function WardSection({ ward, onSelectBed, expandedWard, onToggleExpand }) {
  return (
    <div className="ward-section">
      <div className="ward-header" onClick={() => onToggleExpand(ward.id)}>
        <div className="ward-info">
          <h2 className="ward-name">{ward.name}</h2>
          <div className="ward-stats">
            <span className="stat available">
              <strong>{ward.availableBeds}</strong> Available
            </span>
            <span className="stat total">
              <strong>{ward.totalBeds}</strong> Total
            </span>
            <span className="stat occupied">
              <strong>{ward.totalBeds - ward.availableBeds}</strong> Occupied
            </span>
          </div>
        </div>
        <button className="expand-btn">{expandedWard === ward.id ? '▼' : '▶'}</button>
      </div>

      {expandedWard === ward.id && (
        <div className="beds-grid">
          {ward.beds.map((bed) => (
            <BedCard
              key={bed.id}
              bed={bed}
              wardId={ward.id}
              onSelectBed={onSelectBed}
            />
          ))}
        </div>
      )}
    </div>
  );
}
