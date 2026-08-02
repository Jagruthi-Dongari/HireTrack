function ApplicantTable({
  applicants,
  deleteApplicant,
  setEditingApplicant,
}) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 mt-8">
      <h2 className="text-2xl font-bold mb-4">
        Applicant List
      </h2>

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-blue-600 text-white">
            <th className="p-3">Name</th>
            <th className="p-3">Email</th>
            <th className="p-3">Phone</th>
            <th className="p-3">Position</th>
            <th className="p-3">Status</th>
            <th className="p-3">Action</th>
          </tr>
        </thead>

        <tbody>
          {applicants.length > 0 ? (
            applicants.map((applicant) => (
              <tr
                key={applicant._id}
                className="text-center border-b hover:bg-gray-100"
              >
                <td className="p-3">{applicant.name}</td>

                <td className="p-3">{applicant.email}</td>

                <td className="p-3">{applicant.phoneNumber}</td>

                <td className="p-3">{applicant.position}</td>

                <td
                  className={`p-3 font-semibold ${
                    applicant.status === "Selected"
                      ? "text-green-600"
                      : applicant.status === "Interview"
                      ? "text-yellow-600"
                      : applicant.status === "Rejected"
                      ? "text-red-600"
                      : "text-blue-600"
                  }`}
                >
                  {applicant.status}
                </td>

                <td className="p-3 space-x-2">
                  <button
                    onClick={() => setEditingApplicant(applicant)}
                    className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600"
    >
  Edit
</button>
                  <button
                    onClick={() => deleteApplicant(applicant._id)}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="p-6 text-gray-500">
                No applicants found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ApplicantTable;