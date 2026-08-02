function Navbar() {
  return (
    <nav className="bg-blue-700 text-white flex justify-between items-center px-8 py-4 shadow-md">

      <h1 className="text-2xl font-bold">
        HireTrack
      </h1>

      <div className="flex items-center gap-4">

        <span className="text-lg">
          Welcome, Recruiter
        </span>

        <button className="bg-white text-blue-700 px-4 py-2 rounded-lg hover:bg-gray-200">
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;