import React, { useState } from "react";
import { ref, update, remove } from "firebase/database";
import { database } from "../firebase";

export default function UpdateProfile({ currentUser, currentUserData, closeModal }) {
    const [formData, setFormData] = useState({
        displayName: currentUserData?.displayName || "",
        firstName: currentUserData?.firstName || "",
        lastName: currentUserData?.lastName || "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = async () => {
        if (!currentUser?.uid) return;
        await update(ref(database, `users/${currentUser.uid}`), formData);
        closeModal();
      };

    const handleDelete = async () => {
        if (!currentUser?.uid) return;
        await remove(ref(database, `users/${currentUser.uid}`));
        closeModal();
    };

    return (
        <div className="updateProfileModal">
            <h2>Update Profile</h2>
            <div class="updateInputs">
            <label>Display Name:</label>
            <input
                name="displayName"
                value={formData.displayName}
                onChange={handleChange}
                placeholder="Display Name"
            />
            <label>First Name:</label>
            <input
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="First Name"
            />
             <label>Last Name:</label>
             <input
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Last Name"
            />
            </div>

            <div className="buttonGroup">
                <button onClick={handleSave}>Save</button>
                <button onClick={handleDelete}>Delete</button>
                <button onClick={closeModal}>Cancel</button>
            </div>
        </div>
    )
}