import { useState } from 'react';
import './App.css';
import LoginForm from './components/LoginForm';
import TaskDashboard from './components/TaskDashboard';

const USER_CREDENTIALS = {
  admin: 'admin',
  user: 'user',
};

const INITIAL_TASKS = {
  admin: [
    {
      id: 1,
      title: 'Review weekly performance',
      description: 'Check the dashboard metrics and update the team on progress.',
      dueDate: '2026-06-01',
      completed: false,
    },
    {
      id: 2,
      title: 'Prepare stand-up notes',
      description: 'Summarize yesterday’s wins and today’s priorities.',
      dueDate: '2026-06-02',
      completed: true,
    },
  ],
  user: [
    {
      id: 3,
      title: 'Submit expense claim',
      description: 'Upload receipts and fill in the report for travel expenses.',
      dueDate: '2026-05-30',
      completed: false,
    },
  ],
};

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [tasksByUser, setTasksByUser] = useState(INITIAL_TASKS);
  const [loginError, setLoginError] = useState('');

  const handleLogin = ({ username, password }) => {
    if (!username || !password) {
      setLoginError('Please enter both username and password.');
      return;
    }

    if (USER_CREDENTIALS[username] && USER_CREDENTIALS[username] === password) {
      setCurrentUser(username);
      setLoginError('');
      return;
    }

    setLoginError('Invalid username or password.');
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleAddTask = (task) => {
    setTasksByUser((prev) => {
      const nextTasks = [{ id: Date.now(), completed: false, ...task }, ...(prev[currentUser] || [])];
      return {
        ...prev,
        [currentUser]: nextTasks,
      };
    });
  };

  const handleToggleComplete = (taskId) => {
    setTasksByUser((prev) => ({
      ...prev,
      [currentUser]: prev[currentUser].map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      ),
    }));
  };

  const handleDeleteTask = (taskId) => {
    setTasksByUser((prev) => ({
      ...prev,
      [currentUser]: prev[currentUser].filter((task) => task.id !== taskId),
    }));
  };

  return (
    <div className="App">
      {currentUser ? (
        <TaskDashboard
          user={currentUser}
          tasks={tasksByUser[currentUser] || []}
          onAddTask={handleAddTask}
          onToggleComplete={handleToggleComplete}
          onDeleteTask={handleDeleteTask}
          onLogout={handleLogout}
        />
      ) : (
        <LoginForm onLogin={handleLogin} error={loginError} />
      )}
    </div>
  );
}

export default App;
