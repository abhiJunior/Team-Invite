
import Home from "./Pages/Home"
import CurrentUserProvider from "./Context/CurrentUser"

function App(){
  return (
    <>
      <div>
        <CurrentUserProvider>
          <Home/>
        </CurrentUserProvider>
        
      </div>
      
    </>
  )
}

export default App