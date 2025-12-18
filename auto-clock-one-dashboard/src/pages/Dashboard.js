import React from 'react';
import MapView from '../components/MapView';
import ShiftTable from '../components/ShiftTable';

export default function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <MapView />
      <ShiftTable />
    </div>
  );
}
