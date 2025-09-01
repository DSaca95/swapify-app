import React from 'react';

import { useView } from "../CurrentViewContext.jsx";

import HomeButton from './HomeIcon';
import SearchButton from './SearchIcon';
import PostButton from './PostIcon';
import NotiButton from './NotiIcon';



function NavTools() {
  const { setCurrentView } = useView();
  return (
    <div className='navContainer'>
      <button className='navButton' onClick={() => setCurrentView("feed")}>
        <HomeButton />
        <span>Feed</span>
      </button>

      <button className='navButton' onClick={() => setCurrentView("search")}>
        <SearchButton />
        <span>Search</span>
      </button>

      <button className='navButton' onClick={() => setCurrentView("create")}>
        <PostButton />
        <span>Post</span>
      </button>

      <button className='navButton' onClick={() => setCurrentView("notifications")}>
        <NotiButton />
        <span>Notifications</span>
      </button>
    </div>
  );
}

export default NavTools;
