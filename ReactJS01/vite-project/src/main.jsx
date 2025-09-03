import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'

// Import CSS nếu cần
import './components/styles/global.css';

// Simple Authentication App
const AuthApp = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState('');

  // Register function
  const handleRegister = async (formData) => {
    try {
      const response = await fetch('http://localhost:8080/v1/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      
      if (response.ok && data) {
        setMessage('Registration successful! Please login.');
        setCurrentPage('login');
      } else {
        setMessage('Registration failed: ' + (data.message || 'Unknown error'));
      }
    } catch (error) {
      setMessage('Registration failed: ' + error.message);
    }
  };

  // Login function
  const handleLogin = async (formData) => {
    try {
      const response = await fetch('http://localhost:8080/v1/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      
      if (response.ok && data.EC === 0) {
        localStorage.setItem('access_token', data.access_token);
        setUser(data.user);
        setMessage('Login successful!');
        setCurrentPage('home');
      } else {
        setMessage('Login failed: ' + (data.EM || 'Invalid credentials'));
      }
    } catch (error) {
      setMessage('Login failed: ' + error.message);
    }
  };

  // Forgot Password function
  const handleForgotPassword = async (email) => {
    try {
      // Giả lập API call cho forgot password
      setMessage(`Password reset instructions sent to ${email}`);
      setTimeout(() => {
        setCurrentPage('login');
      }, 2000);
    } catch (error) {
      setMessage('Failed to send reset instructions: ' + error.message);
    }
  };

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem('access_token');
    setUser(null);
    setMessage('Logged out successfully');
    setCurrentPage('home');
  };

  // Register Page Component
  const RegisterPage = () => {
    const [formData, setFormData] = useState({
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      
      if (formData.password !== formData.confirmPassword) {
        setMessage('Passwords do not match!');
        return;
      }
      
      if (formData.password.length < 6) {
        setMessage('Password must be at least 6 characters!');
        return;
      }

      handleRegister({
        name: formData.name,
        email: formData.email,
        password: formData.password
      });
    };

    return (
      <div style={{ maxWidth: '400px', margin: '20px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '5px' }}>
        <h2>Register</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '10px' }}>
            <label>Name:</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
              style={{ width: '100%', padding: '8px', margin: '5px 0' }}
            />
          </div>
          
          <div style={{ marginBottom: '10px' }}>
            <label>Email:</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
              style={{ width: '100%', padding: '8px', margin: '5px 0' }}
            />
          </div>
          
          <div style={{ marginBottom: '10px' }}>
            <label>Password:</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required
              style={{ width: '100%', padding: '8px', margin: '5px 0' }}
            />
          </div>
          
          <div style={{ marginBottom: '10px' }}>
            <label>Confirm Password:</label>
            <input
              type="password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
              required
              style={{ width: '100%', padding: '8px', margin: '5px 0' }}
            />
          </div>
          
          <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '3px' }}>
            Register
          </button>
        </form>
        
        <div style={{ textAlign: 'center', marginTop: '10px' }}>
          <span>Already have an account? </span>
          <button onClick={() => setCurrentPage('login')} style={{ background: 'none', border: 'none', color: '#007bff', cursor: 'pointer' }}>
            Login
          </button>
        </div>
      </div>
    );
  };

  // Login Page Component
  const LoginPage = () => {
    const [formData, setFormData] = useState({
      email: '',
      password: ''
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      handleLogin(formData);
    };

    return (
      <div style={{ maxWidth: '400px', margin: '20px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '5px' }}>
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '10px' }}>
            <label>Email:</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
              style={{ width: '100%', padding: '8px', margin: '5px 0' }}
            />
          </div>
          
          <div style={{ marginBottom: '10px' }}>
            <label>Password:</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required
              style={{ width: '100%', padding: '8px', margin: '5px 0' }}
            />
          </div>
          
          <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '3px' }}>
            Login
          </button>
        </form>
        
        <div style={{ textAlign: 'center', marginTop: '10px' }}>
          <button onClick={() => setCurrentPage('forgot')} style={{ background: 'none', border: 'none', color: '#007bff', cursor: 'pointer' }}>
            Forgot Password?
          </button>
        </div>
        
        <div style={{ textAlign: 'center', marginTop: '10px' }}>
          <span>Don't have an account? </span>
          <button onClick={() => setCurrentPage('register')} style={{ background: 'none', border: 'none', color: '#007bff', cursor: 'pointer' }}>
            Register
          </button>
        </div>
      </div>
    );
  };

  // Forgot Password Page Component
  const ForgotPasswordPage = () => {
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
      e.preventDefault();
      handleForgotPassword(email);
    };

    return (
      <div style={{ maxWidth: '400px', margin: '20px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '5px' }}>
        <h2>Forgot Password</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '10px' }}>
            <label>Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ width: '100%', padding: '8px', margin: '5px 0' }}
              placeholder="Enter your email address"
            />
          </div>
          
          <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '3px' }}>
            Send Reset Instructions
          </button>
        </form>
        
        <div style={{ textAlign: 'center', marginTop: '10px' }}>
          <button onClick={() => setCurrentPage('login')} style={{ background: 'none', border: 'none', color: '#007bff', cursor: 'pointer' }}>
            Back to Login
          </button>
        </div>
      </div>
    );
  };

  // Home Page Component
  const HomePage = () => {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h1>Welcome to JWT Authentication System</h1>
        {user ? (
          <div>
            <h2>Hello, {user.name}!</h2>
            <p>Email: {user.email}</p>
            <button onClick={handleLogout} style={{ padding: '10px 20px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '3px' }}>
              Logout
            </button>
          </div>
        ) : (
          <div>
            <p>Please login or register to continue</p>
            <button onClick={() => setCurrentPage('login')} style={{ margin: '10px', padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '3px' }}>
              Login
            </button>
            <button onClick={() => setCurrentPage('register')} style={{ margin: '10px', padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '3px' }}>
              Register
            </button>
          </div>
        )}
      </div>
    );
  };

  // Main render function
  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <HomePage />;
      case 'register':
        return <RegisterPage />;
      case 'login':
        return <LoginPage />;
      case 'forgot':
        return <ForgotPasswordPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div>
      {/* Navigation */}
      <nav style={{ padding: '10px', backgroundColor: '#f8f9fa', borderBottom: '1px solid #dee2e6' }}>
        <button onClick={() => setCurrentPage('home')} style={{ margin: '0 5px', padding: '5px 10px' }}>
          Home
        </button>
        {!user && (
          <>
            <button onClick={() => setCurrentPage('login')} style={{ margin: '0 5px', padding: '5px 10px' }}>
              Login
            </button>
            <button onClick={() => setCurrentPage('register')} style={{ margin: '0 5px', padding: '5px 10px' }}>
              Register
            </button>
          </>
        )}
        {user && (
          <span style={{ marginLeft: '10px' }}>Welcome, {user.name}!</span>
        )}
      </nav>

      {/* Message Display */}
      {message && (
        <div style={{ padding: '10px', margin: '10px', backgroundColor: message.includes('successful') ? '#d4edda' : '#f8d7da', border: '1px solid', borderColor: message.includes('successful') ? '#c3e6cb' : '#f5c6cb', borderRadius: '3px' }}>
          {message}
          <button onClick={() => setMessage('')} style={{ float: 'right', background: 'none', border: 'none', fontSize: '16px' }}>×</button>
        </div>
      )}

      {/* Page Content */}
      {renderPage()}
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthApp />
  </React.StrictMode>,
)