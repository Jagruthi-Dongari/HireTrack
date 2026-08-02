import { useState, useEffect } from "react";

function AddApplicantForm({
  addApplicant,
  updateApplicant,
  editingApplicant,
}) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    position: "",
    status: "Applied",
  });

  // Fill form when Edit button is clicked
  useEffect(() => {
    if (editingApplicant) {
      setFormData({
        fullName: editingApplicant.name,
        email: editingApplicant.email,
        phoneNumber: editingApplicant.phoneNumber,
        position: editingApplicant.position,
        status: editingApplicant.status,
      });
    }
  }, [editingApplicant]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const applicantData = {
      name: formData.fullName,
      email: formData.email,
      phoneNumber: formData.phoneNumber,
      position: formData.position,
      status: formData.status,
    };

    if (editingApplicant) {
      await updateApplicant(editingApplicant._id, applicantData);
    } else {
      await addApplicant(applicantData);
    }

    // Clear form
    setFormData({
      fullName: "",
      email: "",
      phoneNumber: "",
      position: "",
      status: "Applied",
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mt-8">
      <h2 className="text-2xl font-bold mb-6">
        {editingApplicant ? "Edit Applicant" : "Add New Applicant"}
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-4">

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            className="border rounded-lg p-3"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="border rounded-lg p-3"
            required
          />

          <input
            type="text"
            name="phoneNumber"
            placeholder="Phone Number"
            value={formData.phoneNumber}
            onChange={handleChange}
            className="border rounded-lg p-3"
            required
          />

          <input
            type="text"
            name="position"
            placeholder="Position"
            value={formData.position}
            onChange={handleChange}
            className="border rounded-lg p-3"
            required
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="border rounded-lg p-3"
          >
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>

        </div>

        <button
          type="submit"
          className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          {editingApplicant ? "Update Applicant" : "Add Applicant"}
        </button>
      </form>
    </div>
  );
}

export default AddApplicantForm;