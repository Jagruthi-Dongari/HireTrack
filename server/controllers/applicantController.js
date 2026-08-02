const Applicant = require("../models/Applicant");

// Get all applicants
const getApplicants = async (req, res) => {
  try {
    const applicants = await Applicant.find();
    res.status(200).json(applicants);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Add a new applicant
const addApplicant = async (req, res) => {
  try {
    const applicant = new Applicant(req.body);

    const savedApplicant = await applicant.save();

    res.status(201).json(savedApplicant);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

// Update an applicant
const updateApplicant = async (req, res) => {
  try {
    const applicant = await Applicant.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!applicant) {
      return res.status(404).json({
        message: "Applicant not found",
      });
    }

    res.status(200).json(applicant);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete an applicant
const deleteApplicant = async (req, res) => {
  try {
    const applicant = await Applicant.findByIdAndDelete(req.params.id);

    if (!applicant) {
      return res.status(404).json({
        message: "Applicant not found",
      });
    }

    res.status(200).json({
      message: "Applicant deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getApplicants,
  addApplicant,
  updateApplicant,
  deleteApplicant,
};