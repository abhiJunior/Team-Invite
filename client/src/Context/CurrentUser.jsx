
import { createContext } from "react";
import { useState } from "react";

export const CurrentUserContext = createContext()

function CurrentUserProvider({children}){

    const [currentUser,setCurrentUser] = useState({
        name: "Alex Developer",
        role: "Admin", // Options: 'Admin', 'Member'
        plan: "Free"   // Options: 'Free', 'Pro'
    })
    return (
        <CurrentUserContext.Provider value = {{currentUser,setCurrentUser}}>
            {children}
        </CurrentUserContext.Provider>
    )
}

export default CurrentUserProvider