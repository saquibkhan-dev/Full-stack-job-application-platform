import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    role: String,
    company: String,
    matchScore: Number,
    status: {
      type: String,
      default: "Applied", // Applied | Interview | Rejected | Offer
    },
    followUpDate: {
  type: Date,
},

  },
  
  { timestamps: true }
);

export default mongoose.model("Application", applicationSchema);
