const express = require("express");
const router = express.Router();

const {
  getApplicants,
  addApplicant,
  updateApplicant,
  deleteApplicant,
} = require("../controllers/applicantController");

// GET all applicants
router.get("/", getApplicants);

// POST new applicant
router.post("/", addApplicant);

// PUT update applicant
router.put("/:id", updateApplicant);

// DELETE applicant
router.delete("/:id", deleteApplicant);

module.exports = router;