import { useState } from "react";
import { useLoader } from "../LoaderContext";
import {database} from "../firebase";
import {ref as dbRef, push} from "firebase/database";
import { useAuth } from "../AuthContext";

export default function CreateOffer() {
  const { currentUser } = useAuth();
  const [form, setForm] = useState({
    title: "",
    description: "",
    estimatedValue: "",
    category: "item",
    image: "",
    availability: "",
  });
  const {currentUser} = useAuth();
  const {showLoader, hideLoader} = useLoader();
  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm({...form, image: reader.result})
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);
  }
  const  handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submitted Offer:", form);
    showLoader();

    const newOffer = {
      ...form,
      userId: currentUser?.uid || null,
      userEmail: currentUser?.email || null,
      createdAt: Date.now(),
    };
    await push(dbRef(database, "newOffer"), newOffer);
    setForm({
      title: "",
      description: "",
      estimatedValue: "",
      category: "item",
      image: "",
      availability: "",
    });
    setPreview(null);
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
      <div>
        <input type="file" onChange={handleImageChange} />
        {preview && <img src={preview} alt="Preview" style={{ width: 200 }} />}
      </div>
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
