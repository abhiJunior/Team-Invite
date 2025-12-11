import { useContext } from "react";
import { CurrentUserContext } from "../Context/CurrentUser";

function ExportButton() {
  const { currentUser } = useContext(CurrentUserContext);

  function handleExport() {
    // role based access
    if (currentUser.plan === "Free") {
      alert("Please upgrade to Pro.");
      return;
    }

    console.log("Downloading...");
  }

  return (
    <button
      onClick={handleExport}
      className="mt-6 px-6 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700 transition cursor-pointer"
    >
      Export to PDF
    </button>
  );
}

export default ExportButton;
