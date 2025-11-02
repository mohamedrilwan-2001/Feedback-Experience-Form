import React, { useState } from 'react';
import '../styles/FeedbackForm.css';
import axios from 'axios';

function FeedbackForm() {
  const [feedback, setFeedback] = useState({
    id: '',
    name: '',
    course: '',
    message: '',
    email: '',
  });

  const [searchId, setSearchId] = useState('');
  const [searchedFeedback, setSearchedFeedback] = useState(null);

  const handleChange = (e) => {
    setFeedback({ ...feedback, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await axios.post('/api/FeedbackDb', feedback);
      alert('Feedback submitted!');
    } catch (err) {
      alert('Error submitting feedback');
      console.error(err);
    }
  };

  const handleUpdate = async () => {
    try {
      await axios.put(`/api/FeedbackDb/${feedback.id}`, feedback);
      alert('Feedback updated!');
    } catch (err) {
      alert('Error updating feedback');
      console.error(err);
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`/api/FeedbackDb/${feedback.id}`);
      alert('Feedback deleted!');
    } catch (err) {
      alert('Error deleting feedback');
      console.error(err);
    }
  };

  const handleSearch = async () => {
    try {
      const res = await axios.get(`/api/FeedbackDb/${searchId}`);
      setFeedback(res.data);
      setSearchedFeedback(res.data);
    } catch (err) {
      alert('Error fetching data');
      console.error(err);
    }
  };

  return (
    <div className="feedback-form">
      <div className="search-section">
        <input
          type="number"
          placeholder="Search by ID"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      <input name="id" placeholder="ID" value={feedback.id} onChange={handleChange} />
      <input name="name" placeholder="Name" value={feedback.name} onChange={handleChange} />
      <input name="course" placeholder="Course" value={feedback.course} onChange={handleChange} />
      <input name="message" placeholder="Message" value={feedback.message} onChange={handleChange} />
      <input name="email" placeholder="Email" value={feedback.email} onChange={handleChange} />

      <div className="btn-group">
        <button onClick={handleSubmit}>Submit</button>
        <button onClick={handleUpdate}>Update</button>
        <button onClick={handleDelete}>Delete</button>
      </div>

      {/* ✅ Display searched feedback in table */}
      {searchedFeedback && (
        <div className="search-result">
          <h3>Search Result:</h3>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Course</th>
                <th>Message</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{searchedFeedback.id}</td>
                <td>{searchedFeedback.name}</td>
                <td>{searchedFeedback.course}</td>
                <td>{searchedFeedback.message}</td>
                <td>{searchedFeedback.email}</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default FeedbackForm;
