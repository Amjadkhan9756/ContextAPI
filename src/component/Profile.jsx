import UserContext from "../context/UserContext";
import React, { useContext } from "react";



function Profile() {
    const { user } = useContext(UserContext);
    if (!user) {
        return <div>Please log in to view your profile.</div>;
    }
    return (
        <>
            <h1>Profile</h1>
            <p>Welcome, {user.username}!</p>
        </>
    )
}

export default Profile;
