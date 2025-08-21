"use client";
import { useState } from "react";

export default function QuestionnaireForm() {
    
  const [formData, setFormData] = useState({
    employeeId: "emp123" , // 🔑 Replace with session user
    projects: "",
    teamLeads: "",
    ticketsResolved: 0,
    challenge: "",
    overcome: "",
    ratings: {
      jobKnowledge: 0,
      productivity: 0,
      problemSolving: 0,
      communication: 0,
      teamwork: 0,
      ownership: 0,
      learning: 0,
    },
    newSkills: "",
    improvements: "",
    futureSkills: "",
    support: "",
    comments: "",
  });

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleRatingChange = (field: keyof typeof formData.ratings, value: number) => {
    setFormData((prev) => ({
      ...prev,
      ratings: { ...prev.ratings, [field]: value },
    }));
  };

const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/appraisals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
    });
    if (res.ok) {
        alert("✅ Appraisal Submitted!");
        setFormData({
            employeeId: "", // 🔑 Replace with session user
            projects: "",
            teamLeads: "",
            ticketsResolved: 0,
            challenge: "",
            overcome: "",
            ratings: {
                jobKnowledge: 0,
                productivity: 0,
                problemSolving: 0,
                communication: 0,
                teamwork: 0,
                ownership: 0,
                learning: 0,
            },
            newSkills: "",
            improvements: "",
            futureSkills: "",
            support: "",
            comments: "",
        });
    } else {
        alert("❌ Submission failed");
    }
};

  return (
    <form
      onSubmit={handleSubmit}
      className="min-h-screen bg-gray-100 p-6 text-black placeholder-gray-500"
    >
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8 space-y-6">
        <h1 className="text-2xl font-bold">Employee Self-Appraisal Questionnaire</h1>

        {/* 1. Projects */}
        <label className="block font-semibold">1. Major Projects Worked On</label>
        <textarea
          className="w-full border rounded p-2"
          value={formData.projects}
          onChange={(e) => handleChange("projects", e.target.value)}
        />

        {/* 2. Team Leads */}
        <label className="block font-semibold">2. Team Leads You Worked With</label>
        <input
          className="w-full border rounded p-2"
          value={formData.teamLeads}
          onChange={(e) => handleChange("teamLeads", e.target.value)}
        />

        {/* 3. Tickets */}
        <label className="block font-semibold">3. Total Tickets/Tasks Resolved</label>
        <input
          type="number"
          className="w-full border rounded p-2"
          value={formData.ticketsResolved}
          onChange={(e) => handleChange("ticketsResolved", Number(e.target.value))}
        />

        {/* 4. Challenge */}
        <label className="block font-semibold">4. Most Challenging Task You Faced</label>
        <textarea
          className="w-full border rounded p-2"
          value={formData.challenge}
          onChange={(e) => handleChange("challenge", e.target.value)}
        />

        {/* 5. Overcome */}
        <label className="block font-semibold">5. How Did You Overcome Challenges?</label>
        <textarea
          className="w-full border rounded p-2"
          value={formData.overcome}
          onChange={(e) => handleChange("overcome", e.target.value)}
        />

        {/* 6. Ratings */}
        <h2 className="text-lg font-semibold mt-6">6. Performance Ratings (1–5)</h2>
        {[
          { field: "jobKnowledge", label: "Job Knowledge & Technical Skills" },
          { field: "productivity", label: "Productivity / Task Completion" },
          { field: "problemSolving", label: "Problem Solving & Debugging" },
          { field: "communication", label: "Communication with Team & Clients" },
          { field: "teamwork", label: "Collaboration & Teamwork" },
          { field: "ownership", label: "Ownership & Accountability" },
          { field: "learning", label: "Learning & Adaptability" },
        ].map((q) => (
          <div key={q.field} className="flex items-center justify-between">
            <span>{q.label}</span>
            <select
              className="border rounded p-1"
              value={formData.ratings[q.field as keyof typeof formData.ratings]}
              onChange={(e) =>
                handleRatingChange(
                  q.field as keyof typeof formData.ratings,
                  Number(e.target.value)
                )
              }
            >
              <option value="">Select</option>
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
        ))}

        {/* 7. New Skills */}
        <label className="block font-semibold mt-6">7. New Skills Learned This Year</label>
        <textarea
          className="w-full border rounded p-2"
          value={formData.newSkills}
          onChange={(e) => handleChange("newSkills", e.target.value)}
        />

        {/* 8. Improvements */}
        <label className="block font-semibold">8. Areas That Need Improvement</label>
        <textarea
          className="w-full border rounded p-2"
          value={formData.improvements}
          onChange={(e) => handleChange("improvements", e.target.value)}
        />

        {/* 9. Future Skills */}
        <label className="block font-semibold">9. Future Skills You Want to Learn</label>
        <textarea
          className="w-full border rounded p-2"
          value={formData.futureSkills}
          onChange={(e) => handleChange("futureSkills", e.target.value)}
        />

        {/* 10. Support */}
        <label className="block font-semibold">10. What Support Do You Expect from Team/Company?</label>
        <textarea
          className="w-full border rounded p-2"
          value={formData.support}
          onChange={(e) => handleChange("support", e.target.value)}
        />

        {/* 11. Comments */}
        <label className="block font-semibold">11. Additional Comments</label>
        <textarea
          className="w-full border rounded p-2"
          value={formData.comments}
          onChange={(e) => handleChange("comments", e.target.value)}
        />

        {/* Submit */}
        <div className="pt-6 text-right">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700"
          >
            Submit
          </button>
        </div>
      </div>
    </form>
  );
}
