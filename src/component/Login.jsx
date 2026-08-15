

import UserContextProvider from "./context/UserContextProvider"

import react,{useState,useEffect} from "react"

function Login(){
    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");

    const handleSubmit = (e)=>{
        e.preventDefault();
    }
    return (
        <>
        <input type ="text"
        placeholder="Username"
        value={username}
        onChange={(e)=>setUsername(e.target.value)}
        />
        <input type="password"
        placeholder="Password"

        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        />
        <button onClick={handleSubmit}>Login</button>

        
        </>
    )
}


export default Login