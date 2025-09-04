import HomeButton from './HomeIcon';
import SearchButton from './SearchIcon';
import PostButton from './PostIcon';
import NotiButton from './NotiIcon';
import { useNavigate } from 'react-router-dom';
import {useAuth} from "../AuthContext";

function NavTools() {
  const navigate = useNavigate();
  const {currentUser} = useAuth();

  return (
    <div className='navContainer'>
      <button className='navButton' onClick={() => navigate('/')}>
        <HomeButton />
        <span>Feed</span>
      </button>

      <button className='navButton' onClick={() => navigate('/search')}>
        <SearchButton />
        <span>Search</span>
      </button>

      <button className='navButton' onClick={() => navigate('/post')}>
        <PostButton />
        <span>Post</span>
      </button>
      {currentUser && (
        <button className='navButton' onClick={() => navigate('/notifications')}>
          <NotiButton />
          <span>Notifications</span>
        </button>
      )}
    </div>
  );
}

export default NavTools;
