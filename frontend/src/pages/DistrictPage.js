import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function DistrictPage(){
  const { code } = useParams();
  const [district, setDistrict] = useState(null);
  const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

  useEffect(()=>{
    axios.get(`${API}/districts/${code}`)
      .then(res => setDistrict(res.data))
      .catch(err => {
        console.error('Error fetching district', err);
        setDistrict(null);
      });
  },[code]);

  if (!district) return <p>Loading district data...</p>;

  const data = (district.monthlySummary || []).map(m => ({
    name: m.month + '/' + m.year,
    beneficiaries: m.beneficiaries || 0
  }));

  return (
    <div>
      <h3>{district.name} — {district.year}</h3>
      <div className="card" style={{marginTop:12}}>
        <p><strong>Households Worked:</strong> {district.householdsWorked.toLocaleString()}</p>
        <p><strong>Total Workdays:</strong> {district.totalWorkDays.toLocaleString()}</p>
        <p><strong>Average Wage (₹):</strong> {district.avgWage}</p>
        <p><strong>Funds Utilized (%):</strong> {district.fundsUtilized}</p>
      </div>

      <h4 style={{marginTop:20}}>Monthly beneficiaries</h4>
      <div style={{width:'100%', height:320}}>
        <ResponsiveContainer>
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <Tooltip />
            <Bar dataKey="beneficiaries" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
