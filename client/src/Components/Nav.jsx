import { useContext } from "react"
import { CurrentUserContext } from "../Context/CurrentUser"
function Nav() {
  const { currentUser } = useContext(CurrentUserContext);

  return (
    <nav className="bg-white shadow-md py-4 px-8 flex justify-between sticky top-0 z-10">
      <div className="text-xl font-bold text-indigo-600">CodeKarma</div>

      <div className="flex items-center gap-4">
        <span className="text-gray-600 font-medium">
          {currentUser.name}
        </span>

        <div className="px-3 py-1 rounded-lg bg-indigo-100 text-indigo-600 text-sm">
          {currentUser.role}
        </div>
      </div>
    </nav>
  );
}


export default Nav