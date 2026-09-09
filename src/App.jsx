import Login from "./component/Login"
import Profile from "./component/Profile"
import UserContextProvider from "./contextAPI/UserContextProvider"
function App() {

  return (
    <>
      <UserContextProvider>
        <h1>Welcome to the App</h1>
        <Login/>
        <Profile/>
      </UserContextProvider>
    </>
  )
}

export default App
