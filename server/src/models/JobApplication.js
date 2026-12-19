// JobApplication model - defines the schema for a job application.
// Stage 2, Part 1: schema only (no DB connection, no CRUD routes).
import mongoose from "mongoose";

const jobApplicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: true,
    },
    position: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["Applied", "Interview", "Selected", "Rejected"],
      default: "Applied",
    },
    dateApplied: {
      type: Date,
      default: Date.now,
    },
    jobLink: {
      type: String,
    },
    notes: {
      type: String,
    },
    location: {
      type: String,
    },
    salary: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

const JobApplication = mongoose.model("JobApplication", jobApplicationSchema);

export default JobApplication;
