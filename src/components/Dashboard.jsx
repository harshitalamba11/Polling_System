import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const [polls, setPolls] = useState([]);

  useEffect(() => {
    const fetchPolls = async () => {
  try {
    const res = await axios.get('http://localhost:5000/api/poll'); // ✅ await the request
    setPolls(res.data); // ✅ now res contains the response
  } catch (err) {
    console.log(err);
  }
};

    fetchPolls();
  }, []);

  return (
    <div>
      <div className='poll-container'>
        <h2>Active Polls</h2>
        {polls.length === 0 ? (
          <p>No Polls Found.</p>
        ) : (
          <div className='poll-grid'>
            {polls.map((poll) => (
              
                <Link to={`/poll/${poll._id}`} className='poll-link'>
                  <div key={poll._id} className='poll-item'>
                    {poll.question}
                  </div>
                </Link>
            ))}
          </div>
        )}
      </div>
      <Link to="/create" className="no-underline">
        <button className="create-poll-button">
          Create New Poll
        </button>
      </Link>

    </div>
  );
};

export default Dashboard;
