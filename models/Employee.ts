import mongoose, { Schema, Document } from "mongoose";

export interface IEmployee extends Document {
  name: string;
  designation: string;
  role: "employee" | "manager";
}

const EmployeeSchema = new Schema<IEmployee>({
  name: { type: String, required: true },
  designation: { type: String, required: true },
  role: { type: String, enum: ["employee", "manager"], default: "employee" },
});

export default mongoose.models.Employee ||
  mongoose.model<IEmployee>("Employee", EmployeeSchema);
