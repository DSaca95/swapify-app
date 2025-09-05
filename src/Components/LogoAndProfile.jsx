import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../AuthContext';

function LogoAndProfile() {
    const {currentUser, signOut} = useAuth()
    const location = useLocation();
    const navigate = useNavigate();

    return(
        <div className='logoProfContainer'>
            <div className='logoContainer' onClick={() => navigate('/')}></div>
            <div className='profileContainer'>
                {location.pathname !== "/profile" && (
                    <div className='prof' onClick={() => navigate('/profile')}>
                        <div className="profileIcon"></div>
                        <span className="profileText">Profile</span>
                    </div>
                )}
                {currentUser ? (
                    <button className='signOutButton' onClick={signOut}>Sign out</button>
                ) : (
                    <button className='signUpButton' 
                        onClick={() => navigate('/register')}>
                        Sign Up
                    </button>
                )}
            </div>
        </div>
    )
}

export default LogoAndProfile;