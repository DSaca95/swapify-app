import React from "react";
import { useAuth } from "../AuthContext";

function Profile() {
const user = useAuth()
    return (
        <div className="profilePageContainer">
            <h2>Profile:</h2>
            <div className="user-card">
                <h2>User: {user.displayName}</h2>
                <div className="profilePicture"></div>
                <div className="userInfo">
                    <span>email: {user.email}</span>
                    <span>First Name: {}</span>
                    <span>Last Name: {}</span>
                </div>
                    <button className="updateButton">
                        Update
                    </button>
            </div>
            <div className="myOffers">
                <h2>My Offers:</h2>
                <div className="offerList">
                    
                </div>
            </div>
        </div>
    )
}
export default Profile;