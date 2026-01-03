import mongoose from "mongoose";

const analysisSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    resumeText: String,
    optimizedResume: String,
    jobs: Array,
  },
  { timestamps: true }
);

export default mongoose.model("Analysis", analysisSchema);
