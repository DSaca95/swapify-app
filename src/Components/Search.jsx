import React, { useEffect, useState } from 'react';
import { useLoader } from '../LoaderContext';
import  { useNavigate } from 'react-router-dom';

function Search() {
  const [allOffers, setAllOffers] = useState([]);
  const [filteredOffers, setFilteredOffers] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const { showLoader, hideLoader } = useLoader();
  const navigate = useNavigate();

  const handleSelect = (offer) => {
    navigate('/display-post', { state: offer });
  }
  
  useEffect(() => {
    const fetchForSearch = async () => {
      try {
        showLoader();
        const response = await fetch('https://swapify-796c6-default-rtdb.europe-west1.firebasedatabase.app/newOffer.json');
        const data = await response.json();
        hideLoader();
        
        const offersArray = data ? Object.entries(data).map(([id, value]) => ({
          id,
          ...value,
        }))
        : [];

        setAllOffers(offersArray);
        setFilteredOffers(offersArray);

      } catch (error) {
        console.error(error.message);
      }
    };
    fetchForSearch();
  },[]);

  useEffect(() => {
    let filtered = allOffers;

    if (selectedCategory !== "all") {
      filtered = filtered.filter(
        (offer) => offer.category?.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (searchTerm.trim() !== "") {
      filtered = filtered.filter((offer) => 
        offer.title?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredOffers(filtered);
  }, [searchTerm, selectedCategory, allOffers]);

  return (
    <div className='searchContainer'>
      <h2>Search</h2>
        <input
          type="text"
          placeholder='Search...'
          name="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className='labelContainer'>
          <button
            className={selectedCategory === "all" ? "active" : ""}
            onClick={() => setSelectedCategory("all")}
          >
            All
          </button>
          <button
            className={selectedCategory === "item" ? "active" : ""}
            onClick={() => setSelectedCategory("item")}
          >
            Item
          </button>
          <button
            className={selectedCategory === "skill" ? "active" : ""}
            onClick={() => setSelectedCategory("skill")}
          >
            Skill
          </button>
          <button 
            className={selectedCategory === "time" ? "active" : ""}
            onClick={() => setSelectedCategory("time")}
          >
            Time
          </button>
        </div>
        <div className='searchResults'>
          {filteredOffers.length === 0 && <p>No results found...</p>}
          {filteredOffers.map((offer) => (
            <div key={offer.id} className='searchItem'>
              <div className={`post-img ${offer.category.toLowerCase()}`}></div>
              <h3>{offer.title}</h3>
              <span className='category'>{offer.category}</span>
              <span>{offer.estimatedValue} $</span>
              <button 
              className='discButton'
              id={offer.id}
              onClick={ () => {
                handleSelect(offer);
              }}
              >
                Discover
              </button>
            </div>
          ))}
        </div>
    </div>
  )
}

export default Search