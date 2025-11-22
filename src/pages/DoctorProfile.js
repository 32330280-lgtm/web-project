import React from 'react';
import { useParams } from 'react-router-dom';

const info = {
  1: {name:'Dr. Rana Ahmed', specialty:'Cardiology', bio:'10 years experience. Focus on heart health.'},
  2: {name:'Dr. Omar Saleh', specialty:'Dermatology', bio:'Skin specialist with research interests.'},
  3: {name:'Dr. Lina Karim', specialty:'Pediatrics', bio:'Loves working with children.'}
};

export default function DoctorProfile(){
  const { id } = useParams();
  const d = info[id] || {name:'Unknown', specialty:'', bio:''};
  return (
    <div>
      <h1>{d.name}</h1>
      <p><strong>Specialty:</strong> {d.specialty}</p>
      <p>{d.bio}</p>
      <a href="/assets/project_report.pdf" target="_blank" rel="noreferrer">Download Project PDF</a>
    </div>
  );
}
