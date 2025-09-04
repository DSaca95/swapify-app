import { useState } from "react";
import { useLoader } from "../LoaderContext";

export default function CreateNeedOffer({offer}) {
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
    showLoader();
    console.log("Submitted Offer:", form);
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
    <form className="needOffer" onSubmit={handleSubmit}>
      <h2>Send Need Offer</h2>
      <input
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
      />
      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
      />
      <input
        name="estimatedValue"
        placeholder="Estimated value"
        value={form.estimatedValue}
        onChange={handleChange}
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

      <button className="needButton" type="submit" onClick={handleSubmit}>Post Offer</button>
    </form>
  );
}
