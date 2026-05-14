// Dummy data for wards and beds
export const wardsData = [
  {
    id: 'W001',
    name: 'Cardiology Ward',
    totalBeds: 12,
    availableBeds: 5,
    beds: [
      { id: 'B001', bedNumber: 'A1', status: 'occupied', patient: { name: 'John Doe', admissionDate: '2026-05-10' } },
      { id: 'B002', bedNumber: 'A2', status: 'available', patient: null },
      { id: 'B003', bedNumber: 'A3', status: 'occupied', patient: { name: 'Jane Smith', admissionDate: '2026-05-08' } },
      { id: 'B004', bedNumber: 'A4', status: 'available', patient: null },
      { id: 'B005', bedNumber: 'B1', status: 'available', patient: null },
      { id: 'B006', bedNumber: 'B2', status: 'maintenance', patient: null },
      { id: 'B007', bedNumber: 'B3', status: 'occupied', patient: { name: 'Robert Johnson', admissionDate: '2026-05-12' } },
      { id: 'B008', bedNumber: 'B4', status: 'available', patient: null },
      { id: 'B009', bedNumber: 'C1', status: 'occupied', patient: { name: 'Maria Garcia', admissionDate: '2026-05-09' } },
      { id: 'B010', bedNumber: 'C2', status: 'available', patient: null },
      { id: 'B011', bedNumber: 'C3', status: 'available', patient: null },
      { id: 'B012', bedNumber: 'C4', status: 'occupied', patient: { name: 'David Wilson', admissionDate: '2026-05-11' } },
    ]
  },
  {
    id: 'W002',
    name: 'Orthopedic Ward',
    totalBeds: 10,
    availableBeds: 6,
    beds: [
      { id: 'B013', bedNumber: 'A1', status: 'occupied', patient: { name: 'Sarah Brown', admissionDate: '2026-05-10' } },
      { id: 'B014', bedNumber: 'A2', status: 'available', patient: null },
      { id: 'B015', bedNumber: 'A3', status: 'available', patient: null },
      { id: 'B016', bedNumber: 'A4', status: 'occupied', patient: { name: 'Michael Lee', admissionDate: '2026-05-12' } },
      { id: 'B017', bedNumber: 'B1', status: 'available', patient: null },
      { id: 'B018', bedNumber: 'B2', status: 'available', patient: null },
      { id: 'B019', bedNumber: 'B3', status: 'maintenance', patient: null },
      { id: 'B020', bedNumber: 'B4', status: 'occupied', patient: { name: 'Lisa Anderson', admissionDate: '2026-05-09' } },
      { id: 'B021', bedNumber: 'C1', status: 'available', patient: null },
      { id: 'B022', bedNumber: 'C2', status: 'available', patient: null },
    ]
  },
  {
    id: 'W003',
    name: 'General Medicine Ward',
    totalBeds: 15,
    availableBeds: 7,
    beds: [
      { id: 'B023', bedNumber: 'A1', status: 'occupied', patient: { name: 'Thomas Martinez', admissionDate: '2026-05-08' } },
      { id: 'B024', bedNumber: 'A2', status: 'available', patient: null },
      { id: 'B025', bedNumber: 'A3', status: 'occupied', patient: { name: 'Emily Taylor', admissionDate: '2026-05-11' } },
      { id: 'B026', bedNumber: 'A4', status: 'available', patient: null },
      { id: 'B027', bedNumber: 'B1', status: 'available', patient: null },
      { id: 'B028', bedNumber: 'B2', status: 'occupied', patient: { name: 'Christopher Clark', admissionDate: '2026-05-10' } },
      { id: 'B029', bedNumber: 'B3', status: 'available', patient: null },
      { id: 'B030', bedNumber: 'B4', status: 'available', patient: null },
      { id: 'B031', bedNumber: 'C1', status: 'maintenance', patient: null },
      { id: 'B032', bedNumber: 'C2', status: 'occupied', patient: { name: 'Jessica White', admissionDate: '2026-05-12' } },
      { id: 'B033', bedNumber: 'C3', status: 'available', patient: null },
      { id: 'B034', bedNumber: 'C4', status: 'available', patient: null },
      { id: 'B035', bedNumber: 'D1', status: 'occupied', patient: { name: 'Kevin Harris', admissionDate: '2026-05-09' } },
      { id: 'B036', bedNumber: 'D2', status: 'available', patient: null },
      { id: 'B037', bedNumber: 'D3', status: 'available', patient: null },
    ]
  }
];

export const unassignedPatients = [
  { id: 'P001', name: 'Patricia Jackson', age: 45, condition: 'Hypertension' },
  { id: 'P002', name: 'James Martin', age: 68, condition: 'Diabetes' },
  { id: 'P003', name: 'Barbara Robinson', age: 52, condition: 'Respiratory' },
  { id: 'P004', name: 'Daniel Rodriguez', age: 37, condition: 'Acute Care' },
  { id: 'P005', name: 'Jennifer Miller', age: 41, condition: 'Post-operative' },
];
