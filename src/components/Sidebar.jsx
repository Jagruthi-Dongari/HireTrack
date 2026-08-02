function Sidebar() {
  return (
    <div className="w-64 h-screen bg-gray-900 text-white p-6">

      <h2 className="text-2xl font-bold mb-8">
        Menu
      </h2>

      <ul className="space-y-4">

        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">
          Dashboard
        </li>

        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">
          Applicants
        </li>

        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">
          Jobs
        </li>

        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">
          Settings
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;