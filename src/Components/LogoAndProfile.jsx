import React, { Component } from 'react';
import { useView } from '../CurrentViewContext';

function LogoAndProfile() {
    const { setCurrentView } = useView();

    return(
        <div className='logoProfContainer'>
            <div className='logoContainer'></div>
            <div className='profileContainer'>
                <button className='signUpButton' 
                    onClick={() => setCurrentView("register")}>
                    Sign Up
                </button>
                <div className='prof' onClick={() => setCurrentView("profile")}>
                <div className="profileIcon"></div>
                <span className="profileText">Profile</span>
                </div>
            </div>
        </div>
    )
}

export default LogoAndProfile;