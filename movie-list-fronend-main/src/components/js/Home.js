import React from 'react';
import { Link } from 'react-router-dom';
import '../css/Home.css';


const Home = () => {
    return (
        <div >
            <div className='background'>
                <div className='home-card'>
                    <div class="home-image">
                       
                    </div>
                    <div className="home-container">
                        <h1>Welcome to Our Website!</h1>
                        <p>Managing the film collection is equally streamlined. Users can organize films into custom lists, such as “Must-Watch,” “Favorites,” or “Watched,” making it easy to keep track of their movie journey. Advanced search and filter options allow users to navigate through the extensive library, helping them find specific films or explore new genres and directors.</p>
                        <div className="button-container">
                            <Link to="/login" className="login-button">Login</Link>
                            <Link to="/register" className="register-button">Register</Link>
                        </div>
                    </div>
                    
                </div>
                {/* <footer className="footer">
                    <div className="footer-content">
                        <p>&copy; 2024 Movie Bot. All rights reserved.</p>
                        <div className="footer-links">
                            <a href="#about">About</a>
                            <a href="#contact">Contact</a>
                            <a href="#privacy">Privacy Policy</a>
                        </div>
                    </div>
                </footer> */}
            </div>
        </div>
    );
};

export default Home;