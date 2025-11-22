import React from 'react';
import { Link } from 'react-router-dom';

const doctors = [
  {id: 1, name: 'Dr. Rana Ahmed', specialty: 'Cardiology'},
  {id: 2, name: 'Dr. Omar Saleh', specialty: 'Dermatology'},
  {id: 3, name: 'Dr. Lina Karim', specialty: 'Pediatrics'}
];

export default function Doctors(){
  return (
    <div>
      <h1>Doctors</h1>
      <div className="list">
        {doctors.map(d => (
          <div key={d.id} className="list-item">
            <h3>{d.name}</h3>
            <p>{d.specialty}</p>
            <Link to={`/doctor/${d.id}`} className="btn-small">View Profile</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
