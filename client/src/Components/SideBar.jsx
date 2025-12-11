import { useContext } from "react"
import { CurrentUserContext } from "../Context/CurrentUser"
function SideBar() {
  const { currentUser } = useContext(CurrentUserContext);

  return (
    <aside className="w-60 bg-teal-500 shadow-md rounded-xl p-6 h-fit">
      <h2 className="text-lg font-semibold mb-4">Account Info</h2>

      <div className="space-y-2 text-gray-700">
        <p><strong>Role:</strong> {currentUser.role}</p>
        <p><strong>Plan:</strong> {currentUser.plan}</p>
      </div>

    </aside>
  );
}


export default SideBar