import { Schema, model } from "mongoose";

const dealSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, minlength: 3 },
    description: { type: String, required: true, trim: true },
    partnerName: { type: String, required: true, trim: true },
    partnerUrl: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ["cloud", "marketing", "analytics", "productivity", "devtools"]
    },
    accessLevel: { type: String, required: true, enum: ["public", "locked"], default: "public" },
    eligibility: { type: String, required: true },
    expiresAt: { type: Date }
  },
  { timestamps: true }
);

dealSchema.index({ title: "text", description: "text", partnerName: "text" });
dealSchema.index({ category: 1 });
dealSchema.index({ accessLevel: 1 });

export default model("Deal", dealSchema);
