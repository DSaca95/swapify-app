import React from "react";

function Profile() {

    return (
        <div className="profilePageContainer">
            <h2>Profile:</h2>
            <div className="user-card">
                <h2>User: {}</h2>
                <div className="profilePicture"></div>
                <div className="userInfo">
                    <span>email: {}</span>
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