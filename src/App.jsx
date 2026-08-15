import UserContextProvider from "./context/UserContextProvider"
function App() {

  return (
    <>
      <UserContextProvider>
        <h1>Welcome to the App</h1>
      </UserContextProvider>
    </>
  )
}

export default App
