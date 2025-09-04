import { signOut } from 'firebase/auth';
import React from 'react';
import { useNavigate } from 'react-router-dom';

function LogoAndProfile() {
    const navigate = useNavigate();

    return(
        <div className='logoProfContainer'>
            <div className='logoContainer' onClick={() => navigate('/')}></div>
            <div className='profileContainer'>
                <button className='signUpButton' 
                    onClick={() => navigate('/register')}>
                    Sign Up
                </button>
                
                {window.location.href === 'http://localhost:5173/profile' ? (
                    <button className='signOutButton' onClick={signOut}>Sign out</button>
                ) : (
                    <div className='prof' onClick={() => navigate('/profile')}>
                    <div className="profileIcon"></div>
                    <span className="profileText">Profile</span>
                    </div>
                )}
            </div>
        </div>
    )
}

export default LogoAndProfile;