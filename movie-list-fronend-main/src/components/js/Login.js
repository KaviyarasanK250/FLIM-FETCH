import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import '../css/Login.css';
import { useUserstate } from '../js/UserContext';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const { refreshOtherPages } = useUserstate();
    const [isTyping, setIsTyping] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        // Check if the token exists in localStorage
        const token = localStorage.getItem('token');
        setIsLoggedIn(!!token);
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:3000/login', { email, password });
            if (res.data.message === "Login Successfully") {
                localStorage.setItem('token', res.data.token);
                setIsLoggedIn(true);
                const query = "one piece";
                refreshOtherPages();
                navigate(`/logined/landingPage/${query}`);
            } else {
                setErrorMessage(res.data.message);
            }
        } catch (error) {
            console.error(error);
        }
    };

    const onRegister = () => {
        navigate('/register');
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        setIsLoggedIn(false);
        navigate('/login');
    };

    return (
        <div className="loginflim">
            <div className='login'>
                {isLoggedIn ? (
                    <div className="login-form">
                        <h2 className="form-title">You are logged in</h2>
                        <button onClick={handleLogout} className="form-button">Logout</button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="login-form">
                        <h2 className="form-title">LOGIN</h2>
                        {errorMessage && !isTyping && <p className="error-message">{errorMessage}</p>}
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Email"
                            className="form-input"
                            onFocus={() => setIsTyping(true)}
                            onBlur={() => setIsTyping(false)}
                            required
                        />
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Password"
                            className="form-input"
                            onFocus={() => setIsTyping(true)}
                            onBlur={() => setIsTyping(false)}
                            required
                        />
                        <button type="submit" className="form-button">Login</button>
                        <span onClick={onRegister} className="psw">
                            Don't have an account?.. <Link  to='/register'>Register now</Link>
                        </span>
                    </form>
                )}
            </div>
        </div>
    );
}

export default Login;
