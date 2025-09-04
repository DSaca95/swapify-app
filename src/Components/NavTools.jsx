import React from 'react';

import HomeButton from './HomeIcon';
import SearchButton from './SearchIcon';
import PostButton from './PostIcon';
import NotiButton from './NotiIcon';
import { useNavigate } from 'react-router-dom';



function NavTools() {
  const navigate = useNavigate();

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

      <button className='navButton' onClick={() => navigate('/notifications')}>
        <NotiButton />
        <span>Notifications</span>
      </button>
    </div>
  );
}

export default NavTools;
