import { useState, useEffect } from "react";
import StateCard from "../components/StateCard";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

function DashboardHome() {
  const [stats, setStats] = useState({ totalExercises: 0, uniqueEquipments: 0, uniqueMuscles: 0 });
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://www.exercisedb.dev/api/v1/exercises?limit=100')
      .then(res => res.json())
      .then(result => {
        if (result && result.data) {
          const data = result.data;
          
          const uniqueEq = [...new Set(data.map(ex => ex.equipments[0]))];
          const uniqueMu = [...new Set(data.map(ex => ex.targetMuscles[0]))];
          
          setStats({
            totalExercises: data.length,
            uniqueEquipments: uniqueEq.length,
            uniqueMuscles: uniqueMu.length
          });

          const equipmentCounts = data.reduce((acc, ex) => {
            const eq = ex.equipments[0];
            acc[eq] = (acc[eq] || 0) + 1;
            return acc;
          }, {});

          const formattedData = Object.keys(equipmentCounts).map(key => ({
            name: key, 
            count: equipmentCounts[key]
          }));

          setChartData(formattedData);
        }
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loading">Loading Data...</div>;

  return (
    <div className="dashboard-home">
      <h2>Overviwe</h2>
      
      <div className="card-grid" style={{ display: 'flex', gap: '35px', flexWrap: 'wrap' }}>
        <StateCard title="Total Exercises" value={stats.totalExercises} />
        <StateCard title="Equipment Types" value={stats.uniqueEquipments} />
        <StateCard title="Targeted Muscles" value={stats.uniqueMuscles} />
      </div>

      <div className="chart-section" style={{ marginTop: '50px', background: 'white', padding: '20px', borderRadius: '15px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', borderTop: '5px solid #2C3E50' }}>
        <h3 style={{ marginBottom: '20px', color: '#2C3E50' }}>Exercises Count per Equipment</h3>
        <div style={{ width: '100%', height: 350 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 50 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis 
                dataKey="name" 
                fontSize={12} 
                tick={{fill: '#2C3E50'}} 
                angle={-25} 
                textAnchor="end"
                interval={0}
              />
              <YAxis fontSize={12} tick={{fill: '#2C3E50'}} />
              <Tooltip cursor={{fill: '#F4F4F4'}} />
              <Bar dataKey="count" fill="#FFB347" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default DashboardHome;