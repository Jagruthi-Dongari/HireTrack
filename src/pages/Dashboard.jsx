import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import SearchBar from "../components/SearchBar";
import StatisticsCards from "../components/StatisticsCards";
import ApplicantTable from "../components/ApplicantTable";
import AddApplicantForm from "../components/AddApplicantForm";
import API from "../api/applicantApi";

function Dashboard() {
  const [applicants, setApplicants] = useState([]);
  const [editingApplicant, setEditingApplicant] = useState(null);

  // Search
  const [searchTerm, setSearchTerm] = useState("");

  // Filter
  const [statusFilter, setStatusFilter] = useState("All");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const applicantsPerPage = 5;

  useEffect(() => {
    fetchApplicants();
  }, []);

  // Fetch Applicants
  const fetchApplicants = async () => {
    try {
      const res = await API.get("/");
      setApplicants(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // Add Applicant
  const addApplicant = async (newApplicant) => {
    try {
      const res = await API.post("/", newApplicant);
      setApplicants([...applicants, res.data]);
    } catch (error) {
      console.log(error);
    }
  };

  // Update Applicant
  const updateApplicant = async (id, updatedApplicant) => {
    try {
      const res = await API.put(`/${id}`, updatedApplicant);

      setApplicants(
        applicants.map((app) =>
          app._id === id ? res.data : app
        )
      );

      setEditingApplicant(null);
    } catch (error) {
      console.log(error);
    }
  };

  // Delete Applicant
  const deleteApplicant = async (id) => {
    try {
      await API.delete(`/${id}`);

      setApplicants(
        applicants.filter((app) => app._id !== id)
      );
    } catch (error) {
      console.log(error);
    }
  };

  // Search + Filter
  const filteredApplicants = applicants.filter((applicant) => {
    const matchesSearch =
      applicant.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      applicant.email
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      applicant.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Pagination
  const indexOfLastApplicant =
    currentPage * applicantsPerPage;

  const indexOfFirstApplicant =
    indexOfLastApplicant - applicantsPerPage;

  const currentApplicants =
    filteredApplicants.slice(
      indexOfFirstApplicant,
      indexOfLastApplicant
    );

  const totalPages = Math.ceil(
    filteredApplicants.length / applicantsPerPage
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="flex">
        <Sidebar />

        <div className="flex-1 p-8">

          <h2 className="text-3xl font-bold mb-2">
            Welcome Recruiter 👋
          </h2>

          <p className="text-gray-600 mb-8">
            Manage applicants, jobs, interviews, and hiring progress.
          </p>

          <SearchBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
          />

          <StatisticsCards applicants={applicants} />

          <ApplicantTable
            applicants={currentApplicants}
            deleteApplicant={deleteApplicant}
            setEditingApplicant={setEditingApplicant}
          />

          {/* Pagination */}
          <div className="flex justify-center items-center gap-4 my-6">

            <button
              onClick={() =>
                setCurrentPage(currentPage - 1)
              }
              disabled={currentPage === 1}
              className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-gray-400"
            >
              Previous
            </button>

            <span className="font-semibold">
              Page {currentPage} of {totalPages || 1}
            </span>

            <button
              onClick={() =>
                setCurrentPage(currentPage + 1)
              }
              disabled={
                currentPage === totalPages ||
                totalPages === 0
              }
              className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-gray-400"
            >
              Next
            </button>

          </div>

          <AddApplicantForm
            addApplicant={addApplicant}
            updateApplicant={updateApplicant}
            editingApplicant={editingApplicant}
          />

        </div>
      </div>
    </div>
  );
}

export default Dashboard;