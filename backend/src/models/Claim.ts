import { Schema, model } from "mongoose";

const claimSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    dealId: { type: Schema.Types.ObjectId, ref: "Deal", required: true },
    status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" }
  },
  { timestamps: true }
);

claimSchema.index({ userId: 1, dealId: 1 }, { unique: true });
claimSchema.index({ userId: 1 });
claimSchema.index({ dealId: 1 });

export default model("Claim", claimSchema);
