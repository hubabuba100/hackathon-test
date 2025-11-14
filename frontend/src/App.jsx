import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchVisitData();
  }, []);

  const fetchVisitData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('/api/visit');
      
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h1>🎉 Visit Counter App</h1>
        
        {loading && (
          <div className="loading">Loading...</div>
        )}
        
        {error && (
          <div className="error">
            <p>Error: {error}</p>
            <button onClick={fetchVisitData}>Retry</button>
          </div>
        )}
        
        {data && !loading && (
          <div className="content">
            <div className="message-box">
              <h2>{data.message}</h2>
            </div>
            
            <div className="stats">
              <div className="stat-card">
                <div className="stat-value">{data.visitCount}</div>
                <div className="stat-label">Total Visits</div>
              </div>
            </div>
            
            <div className="timestamp">
              Last updated: {new Date(data.timestamp).toLocaleString()}
            </div>
            
            <button className="refresh-btn" onClick={fetchVisitData}>
              Refresh Count
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
