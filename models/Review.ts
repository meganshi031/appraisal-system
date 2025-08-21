import mongoose, { Schema, Document } from "mongoose";

export interface IReview extends Document {
  employeeId: mongoose.Types.ObjectId;
  year: number;
  skills: string[];
  projects: string[];
  achievements: string;
  selfRating: number;
  managerRating?: number;
  managerFeedback?: string;
}

const ReviewSchema = new Schema<IReview>({
  employeeId: { type: Schema.Types.ObjectId, ref: "Employee", required: true },
  year: { type: Number, default: new Date().getFullYear() },
  skills: [String],
  projects: [String],
  achievements: String,
  selfRating: { type: Number, min: 1, max: 10 },
  managerRating: { type: Number, min: 1, max: 10 },
  managerFeedback: String,
});

export default mongoose.models.Review ||
  mongoose.model<IReview>("Review", ReviewSchema);
