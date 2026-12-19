import mongoose from "mongoose";
import JobApplication from "../models/JobApplication.js";

// Allowed fields that can be created or updated
const allowedFields = [
  "company",
  "position",
  "status",
  "dateApplied",
  "jobLink",
  "notes",
  "location",
  "salary",
];

// Validate MongoDB ObjectId
const isValidId = (id) => {
  return /^[0-9a-fA-F]{24}$/.test(id);
};

// Create a new job application
export const createJob = async (req, res, next) => {
  try {
    const { company, position } = req.body;

    if (!company || !position) {
      return res.status(400).json({
        success: false,
        message: "Company and position are required.",
      });
    }

    const jobData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        jobData[field] = req.body[field];
      }
    });

    const job = await JobApplication.create(jobData);

    return res.status(201).json({
      success: true,
      message: "Job application created successfully.",
      data: job,
    });
  } catch (error) {
    next(error);
  }
};

// Get all job applications
export const getAllJobs = async (req, res, next) => {
  try {
    const jobs = await JobApplication.find().sort({
      dateApplied: -1,
    });

    return res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs,
    });
  } catch (error) {
    next(error);
  }
};

// Get a single job application by ID
export const getJobById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid MongoDB ObjectId.",
      });
    }

    const job = await JobApplication.findById(id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job application not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: job,
    });
  } catch (error) {
    next(error);
  }
};

// Update an existing job application
export const updateJob = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid MongoDB ObjectId.",
      });
    }

    const updateData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    const updatedJob = await JobApplication.findByIdAndUpdate(
      id,
      { $set: updateData },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedJob) {
      return res.status(404).json({
        success: false,
        message: "Job application not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Job application updated successfully.",
      data: updatedJob,
    });
  } catch (error) {
    next(error);
  }
};

// Delete a job application
export const deleteJob = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid MongoDB ObjectId.",
      });
    }

    const deletedJob = await JobApplication.findByIdAndDelete(id);

    if (!deletedJob) {
      return res.status(404).json({
        success: false,
        message: "Job application not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Job application deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};

// Get job application statistics
export const getJobStats = async (req, res, next) => {
  try {
    const total = await JobApplication.countDocuments();

    const statusStats = await JobApplication.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    return res.status(200).json({
      success: true,
      data: {
        total,
        statusStats,
      },
    });
  } catch (error) {
    next(error);
  }
};