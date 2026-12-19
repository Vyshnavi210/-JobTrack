// jobRoutes.js - REST API routes for JobTrack

import { Router } from "express";

import {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob,
  getJobStats,
} from "../controllers/jobController.js";

const router = Router();

// Get job application statistics
// Keep this route BEFORE /:id
router.get("/stats", getJobStats);

// Create a new job application
router.post("/", createJob);

// Get all job applications
router.get("/", getAllJobs);

// Get a single job application
router.get("/:id", getJobById);

// Update a job application
router.put("/:id", updateJob);

// Partially update a job application
router.patch("/:id", updateJob);

// Delete a job application
router.delete("/:id", deleteJob);

export default router;
