import mongoose, { Schema, Document } from "mongoose";

export interface IAppraisal extends Document {
  employeeId: string;
  projects: string;
  teamLeads: string;
  ticketsResolved: number;
  challenge: string;
  overcome: string;
  ratings: {
    jobKnowledge: number;
    productivity: number;
    problemSolving: number;
    communication: number;
    teamwork: number;
    ownership: number;
    learning: number;
  };
  newSkills: string;
  improvements: string;
  futureSkills: string;
  support: string;
  comments: string;
}

const AppraisalSchema = new Schema<IAppraisal>(
  {
    employeeId: { type: String, required: true },
    projects: String,
    teamLeads: String,
    ticketsResolved: Number,
    challenge: String,
    overcome: String,
    ratings: {
      jobKnowledge: Number,
      productivity: Number,
      problemSolving: Number,
      communication: Number,
      teamwork: Number,
      ownership: Number,
      learning: Number,
    },
    newSkills: String,
    improvements: String,
    futureSkills: String,
    support: String,
    comments: String,
  },
  { timestamps: true }
);

export default mongoose.models.Appraisal ||
  mongoose.model<IAppraisal>("Appraisal", AppraisalSchema);
