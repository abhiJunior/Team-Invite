import Nav from "../Components/Nav";
import SideBar from "../Components/SideBar";
import InviteForm from "../Components/InviteForm";
import ExportButton from "../Components/ExportButton";
import AdminFinder from "../Components/AdminFinder";

function Home() {
  return (
    <>
      <div className="min-h-screen bg-gray-100">
        <Nav />

        <div className="flex gap-6 mt-6 px-6">
          <SideBar />

          <main className="flex-1 p-8 bg-white rounded-xl shadow-md">
            <h1 className="text-2xl font-semibold mb-6">Invite Team Member</h1>
            <InviteForm />
            <ExportButton/>
            <AdminFinder/>
          </main>
        </div>
      </div>
    </>
  );
}

export default Home;
