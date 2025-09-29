import React from 'react';
import Login from './components/Login.jsx';
import Register from './components/Register.jsx'; 
import Dashboard from './components/Dashboard.jsx';
import './App.css'; // Add some basic styling

const App = () => {
    const user = JSON.parse(localStorage.getItem('profile'));
    const path = window.location.pathname;

    const renderContent = () => {
        if (!user) {
            if (path === '/register') {
                return <Register />;
            }
            return <Login />;
        }
        return <Dashboard />;
    };

    return <div className="App">{renderContent()}</div>;
};

export default App;