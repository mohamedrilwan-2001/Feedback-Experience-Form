import { useState } from 'react';
import FeedbackForm from './components/FeedbackForm';
import ThemeToggle from './components/ThemeToggle';
import './styles/App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? 'app dark' : 'app'}>
      <div className="container">
        <h1>Feedback Form</h1>
        <ThemeToggle toggle={() => setDarkMode(!darkMode)} darkMode={darkMode} />
        <FeedbackForm />
      </div>
    </div>
  );
}

export default App;
