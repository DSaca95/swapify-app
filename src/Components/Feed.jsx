import React, { useEffect, useState } from 'react'
import { useLoader } from '../LoaderContext.jsx';
import  { useNavigate } from 'react-router-dom';

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const {showLoader, hideLoader} = useLoader();

  const navigate = useNavigate();

  const handleSelect = (offer) => {
    navigate('/display-post', { state: offer });
  }
  useEffect(() => {
    async function fetchFeed(){
    try {
    showLoader();
    const response = await fetch('https://swapify-796c6-default-rtdb.europe-west1.firebasedatabase.app/newOffer.json');
    const data = await response.json();
    hideLoader();
    console.log(data);
    setPosts(() => Object.keys(data).map((key) => ({
      key,
      ...data[key]
    })));

  } catch (error){
    console.error(error);
  }
   
  };
  fetchFeed();
  }, [])

  return (
    <div className='feedContainer'>
        <h2>Feed</h2>
        { posts && posts.map((post) => {
          console.log(post);
          return (
          <div key={post.key} className='post'>
              <div className={`post-img ${post.category.toLowerCase()}`}>
                {post.image && (
                  <img
                    src={post.image}
                    alt={post.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                )}
              </div>
              <div className='postDetails'>
                <h3>{post.title}</h3>
                <p>{post.category}</p>
                <p>Estimated value: {post.estimatedValue}$</p>
              </div>
              <button id={post.id}
              className='discButton'
              onClick={() => {
                handleSelect(post);
              }}
              >
                Discover
              </button>
            </div>
          )
        })
            
        }

    </div>
  )
}
