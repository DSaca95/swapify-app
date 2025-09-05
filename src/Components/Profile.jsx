import React, { useEffect, useState } from "react";
import { useAuth } from "../AuthContext";
import { getDatabase, ref, onValue } from "firebase/database";
import { remove, ref as dbRef } from "firebase/database";
import UpdateProfile from "./UpdateProfile";

function Profile() {
const { currentUser, currentUserData } = useAuth();
const [showUpdate, setShowUpdate] = useState(false);
const [offers, setOffers] = useState(null);
const db = getDatabase();

useEffect(() => {
    if (!currentUser?.uid) return;

    const offersRef = ref(db, "newOffer");
    onValue(offersRef, (snapshot) => {
        const data = snapshot.val();

        if (!data) {
            setOffers([]);
            return;
        }

        const myOffers = Object.entries(data)
            .filter(([, obj]) => obj.userId === currentUser.uid)
            .map(([id, obj]) => ({ id, ...obj }));

            setOffers(myOffers);
    });
}, [currentUser?.uid, db]);

    return (
        <div className="profilePageContainer">
            <h2>Profile:</h2>
            <div className="user-card">
                <h2>User: {currentUserData?.displayName || "-"}</h2>
                <div className="profilePicture"></div>
                <div className="userInfo">
                    <span>email: {currentUserData?.email || currentUser?.email || "-"}</span>
                    <span>First Name: {currentUserData?.firstName || "-"}</span>
                    <span>Last Name: {currentUserData?.lastName || "-"}</span>
                </div>
                    <button 
                        className="updateButton"
                        onClick={() => setShowUpdate(true)}
                    >
                        Update
                    </button>
            </div>

            {showUpdate && (
                <UpdateProfile
                    currentUser={currentUser}
                    currentUserData={currentUserData}
                    closeModal={() => setShowUpdate(false)}
                />
            )}

            <div className="myOffers">
                <h2>My Offers:</h2>
                <div className="offerList">
                    {offers === null && <p>Loading...</p>}
                    {offers !== null && offers.length === 0 && (
                        <p className="noOffers">😢 You don't have any offers yet...</p>
                    )}
                    {offers && offers.length > 0 && offers.map((offer) => (
                        <div key={offer.id} className="offerCard">
                        <h3>{offer.title}</h3>
                        <p>{offer.category}</p>
                        <p>{offer.description}</p>
                        <p>{offer.estimatedValue}$</p>
                        

                        <div className="offerButtons">
                        <button 
                            onClick={async () => {
                                if (!currentUser?.uid) return;
                                await remove(dbRef(db, `newOffer/${offer.id}`));
                            }}
                        >
                        🗑️
                        </button>
                        </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
export default Profile;