"use client"
import { useState, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
} from 'chart.js';
import { Pie, Bar, Line } from 'react-chartjs-2';

// Register the necessary components for Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

// Basic styling for the dashboard layout
const styles = {
    container: {
        padding: '2rem',
        fontFamily: 'sans-serif',
        backgroundColor: '#f4f7f9',
    },
    header: {
        textAlign: 'center',
        marginBottom: '2rem',
        color: '#333',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '2rem',
    },
    chartContainer: {
        backgroundColor: '#fff',
        padding: '1.5rem',
        borderRadius: '8px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    },
    chartTitle: {
        textAlign: 'center',
        marginBottom: '1.5rem',
        color: '#555',
    },
    fullWidth: {
        gridColumn: '1 / -1',
    }
};

function App() {
  const [pieData, setPieData] = useState(null);
  const [barData, setBarData] = useState(null);
  const [lineData, setLineData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // This function fetches and processes the data
    const processData = () => {
      try {
        // In a real app, you would fetch from the URL.
        // For this example, we use the provided response directly.
        const apiData = [
          { "assigned_to_role_user": "Alex", "created_at": 1758272423794, "flow_status": "GREEN" },
          { "assigned_to_role_user": "Alex", "created_at": 1758272461205, "flow_status": "RED" },
          { "assigned_to_role_user": "Bella", "created_at": 1758358861205, "flow_status": "GREEN" },
          { "assigned_to_role_user": "Charlie", "created_at": 1758358861205, "flow_status": "GREEN" },
          { "assigned_to_role_user": "Alex", "created_at": 1758445261205, "flow_status": "RED" },
          { "assigned_to_role_user": "Bella", "created_at": 1758531661205, "flow_status": "YELLOW" },
        ];

        // --- 1. Process for Pie Chart (Status Distribution) ---
        const statusCounts = apiData.reduce((acc, item) => {
          acc[item.flow_status] = (acc[item.flow_status] || 0) + 1;
          return acc;
        }, {});
        setPieData({
          labels: Object.keys(statusCounts),
          datasets: [{
            label: 'Task Status',
            data: Object.values(statusCounts),
            backgroundColor: ['rgba(75, 192, 192, 0.6)', 'rgba(255, 99, 132, 0.6)', 'rgba(255, 206, 86, 0.6)'],
            borderColor: ['#4BC0C0', '#FF6384', '#FFCE56'],
            borderWidth: 1,
          }],
        });

        // --- 2. Process for Bar Chart (Tasks per User) ---
        const userCounts = apiData.reduce((acc, item) => {
          acc[item.assigned_to_role_user] = (acc[item.assigned_to_role_user] || 0) + 1;
          return acc;
        }, {});
        setBarData({
          labels: Object.keys(userCounts),
          datasets: [{
            label: 'Tasks Assigned',
            data: Object.values(userCounts),
            backgroundColor: 'rgba(54, 162, 235, 0.6)',
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 1,
          }]
        });

        // --- 3. Process for Line Chart (Tasks Created Over Time) ---
        const tasksByDate = apiData.reduce((acc, item) => {
          const date = new Date(item.created_at).toLocaleDateString('en-CA'); // YYYY-MM-DD
          acc[date] = (acc[date] || 0) + 1;
          return acc;
        }, {});
        const sortedDates = Object.keys(tasksByDate).sort((a, b) => new Date(a) - new Date(b));
        setLineData({
          labels: sortedDates,
          datasets: [{
            label: 'Tasks Created per Day',
            data: sortedDates.map(date => tasksByDate[date]),
            fill: false,
            borderColor: 'rgba(153, 102, 255, 1)',
            tension: 0.1,
          }]
        });

      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };

    processData();
  }, []); // Empty dependency array means this runs once on component mount

  if (loading) return <p style={{ textAlign: 'center', fontSize: '1.2em' }}>Loading Dashboard...</p>;
  if (error) return <p style={{ textAlign: 'center', color: 'red' }}>Error: {error}</p>;

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Checklist Analysis Dashboard 📊</h1>
      <div style={styles.grid}>
        <div style={styles.chartContainer}>
          <h2 style={styles.chartTitle}>Task Status Distribution</h2>
          {pieData && <Pie data={pieData} />}
        </div>
        <div style={styles.chartContainer}>
          <h2 style={styles.chartTitle}>Tasks per User</h2>
          {barData && <Bar data={barData} options={{ responsive: true, plugins: { legend: { display: false } } }} />}
        </div>
        <div style={{...styles.chartContainer, ...styles.fullWidth}}>
          <h2 style={styles.chartTitle}>Task Creation Trend</h2>
          {lineData && <Line data={lineData} />}
        </div>
      </div>
    </div>
  );
}

export default App;