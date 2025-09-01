import { useState } from "react";
import PostButton from "./PostIcon";
import { useLoader } from "../LoaderContext";

export default function CreateOffer() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    estimatedValue: "",
    category: "item",
    availability: "",
  });

  const {showLoader, hideLoader} = useLoader();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const  handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submitted Offer:", form);
    showLoader();
    await fetch('https://swapify-796c6-default-rtdb.europe-west1.firebasedatabase.app/newOffer.json',{
      method: 'POST',
      body: JSON.stringify(form),
    headers: {
      "Content-type": "application/json"
    }
  });
  setForm({
    title: "",
    description: "",
    estimatedValue: "",
    category: "item",
    availability: "",
  })
  hideLoader();
  }
     
  

  return (    
    <form className="postForm" onSubmit={handleSubmit}>
      <h2>Create New Offer:</h2>
      <input
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
        required
      />
      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        required
      />
      <input
        name="estimatedValue"
        placeholder="Estimated value"
        value={form.estimatedValue}
        onChange={handleChange}
        required
      />
      <select
        name="category"
        value={form.category}
        onChange={handleChange}
      >
        <option value="item">Item</option>
        <option value="skill">Skill</option>
        <option value="time">Time</option>
      </select>
      <input
        name="availability"
        placeholder="Availability"
        value={form.availability}
        onChange={handleChange}
      />

      <button className="postButton" type="submit">
        Post Offer
        </button>
    </form>
  );
}
