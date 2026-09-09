import { useContext } from "react";
import UserContext from "../../contextAPI/UserContext.js";

function Profile(){ 
    const {user} = useContext(UserContext);
    if(!user){
        return <div>Please log in to view your profile.</div>;
    }
    return (<>

    <div>
        {user.username && <h1>Welcome, {user.username}!</h1>}

    </div>
    
    </>)
}

export default Profile;
