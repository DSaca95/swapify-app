import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { sendNotification } from '../utils/notifications';

function DisplayOffer() {

  const navigate = useNavigate()
  const location = useLocation();
  const offer = location.state;
  const {currentUser} = useAuth();
  
  const myOffers = [
    { id: 1, title: "Guitar Lesson", category: "skill" },
    { id: 2, title: "Bowling ball", category: "item" },
    { id: 3, title: "Bicycle", category: "item" },
    { id: 4, title: "Photoshop course (1 month(s))", category: "time" },
  ];

  if (!offer) return <p>No offer selected</p>;
  return (
    <div className='itemContainer'>
      <h2>{offer.title}</h2>
      <div className='itemCard'>

        {offer.image ? (
          <img
            src={offer.image}
            alt={offer.title}
            style={{ width: '400px', height: "400px", objectFit: "contain" }}
          />) : (<div className={`post-img ${offer.category.toLowerCase()}`}></div>
        )}
        <div>
          <p>Category: {offer.category}</p>
          <p>Est.Value: {offer.estimatedValue}</p>
          <p>Availability: {offer.availability}</p>
          <p>Description: {offer.description}</p>
        </div>

      </div>
      <div className='myItems'>
        <h2>My Offers:</h2>
        <p className='hint'>Choose one of your Items for request transfer.</p>
        <select name='myItems' id='myItems'>
        {myOffers.map((item) => (
          <option key={item.id} value={item.id}>
            {item.title} ({item.category})
          </option>
        ))}
        <option value="create">Create an Offer</option>
        </select>
      </div>
      <button
        className='needButton'
        onClick={() => {
          const selectedId = document.getElementById('myItems').value;
          if(selectedId === 'create') {
           navigate('/need-offer');
           return;
          }
          if (currentUser && currentUser.uid !== offer.ownerId) {
            sendNotification(
              offer.ownerId,
              currentUser,
              offer
            );
          }
          alert(`Notification sent to the owner about item #${offer.id}`); 
        }}
      >Need</button>
    </div>
  )
}

export default DisplayOffer