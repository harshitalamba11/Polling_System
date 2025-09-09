import React, { useState } from 'react';
import './CreatePoll.css';

import axios from 'axios';
const CreatePoll = () => {


  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '']);

  // Handle option change
  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  // Add new option
  const addOption = () => {
    setOptions([...options, '']);
  };

  // Remove option
  const removeOption = (index) => {
    const newOptions = options.filter((_, i) => i !== index);
    setOptions(newOptions);
  };

  const PollSubmit=async (e)=>{
    e.preventDefault();
    try {
    const response = await axios.post("http://localhost:5000/api/poll/create", {
      question,
      options,
    });
    alert('Poll created successfully!');
    setQuestion('');
    setOptions(['', '']);
    console.log(response.data);
  } catch (err) {
    console.error(err);
  }
  }
  return (
    <div className='create-poll-container'>
      <h2>Create a New Poll</h2>
      <form>
        <div>
          <label>Question:</label>
          <input
            className='poll-input'
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Options:</label>
          {options.map((option, index) => (
            <div key={index} className='option-group'>
              <input
                value={option}
                onChange={(e) => handleOptionChange(index, e.target.value)}
              />
              {options.length > 2 && (
                <button
                  type="button"
                  className='remove-button'
                  onClick={() => removeOption(index)}
                >
                  Remove
                </button>
              )}
            </div>
          ))}

          <button type="button" onClick={addOption}>Add Option</button>
        </div>
        <button type="submit" onClick={PollSubmit}>Create Poll</button>
      </form>
    </div>
  );
};

export default CreatePoll;
