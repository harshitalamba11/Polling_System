import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from './AuthContext';
import axios from 'axios';
import {BarChart, CartesianGrid,XAxis,ResponsiveContainer, Tooltip, Legend,Bar} from 'recharts'
const Details = () => {
  const { id } = useParams();
  const [poll, setPoll] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();  //to define user
  
  useEffect(() => {
    const fetchPoll = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/poll/${id}`);
        setPoll(res.data);
        setLoading(false);
      } catch (err) {
        console.log('Error fetching poll with id', err);
      }
    };
    fetchPoll();
  }, [id]);

  const handleVote = async () => {
  console.log("User from context:", user);

  if (selectedOption === null) {
    alert('Please select an option');
    return;
  }

  const userId = user ? (user._id || user.id) : null;
  if (!userId) {
    alert('User not logged in');
    return;
  }

  try {
    await axios.post(`http://localhost:5000/api/poll/${id}/vote`, {
      optionIndex: selectedOption,
      userId,
    });

    // ✅ vote ke baad updated poll fetch karo
    const updatedPoll = await axios.get(`http://localhost:5000/api/poll/${id}`);
    setPoll(updatedPoll.data);

    setMessage('Vote recorded successfully!');
  } catch (error) {
    console.log('Error voting:', error);
    setMessage(error.response?.data?.message || 'Error recording vote');
  }
};


  if (loading) {
    return <p>Loading...</p>;
  }
  if (!poll) {
    return <p>Poll not found</p>;
  }
  const totalVotes = poll.options.reduce((total, option) => total + option.votes, 0);

  return (
    <div className='container'>
      <h2 className='poll-title'>{poll.question}</h2>
      <div className='option-container'>
        {poll.options.map((option, index) => {
          const percentage = totalVotes
            ? ((option.votes / totalVotes) * 100).toFixed(2)
            : 0;
          return (
            <div key={index} className='option-items'>
              <label>
                <input
                  type="radio"
                  name="pollOption"
                  value={index}
                  checked={selectedOption === index}
                  onChange={() => setSelectedOption(index)}
                />
                {option.text} (votes: {option.votes}) — {percentage}%
              </label>
            </div>
          );
        })}
      </div>
      <button className='vote-button' onClick={handleVote}>Vote</button>
      {message && <p className='message'>{message}</p>}
      <ResponsiveContainer width='100%' height={300}>
        <BarChart data={poll.options.map((option,index)=>({
          name:option.text,
          votes:option.votes
        }))}>
          <CartesianGrid strokeDasharray='3 3'></CartesianGrid>
          <XAxis dataKey="name"/>
          <Tooltip/>
          <Legend/>
          <Bar dataKey="votes" fill="#82ca9d"></Bar>
          </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Details;
