import "dotenv/config";
import app from "./app";
import { connectDB } from "./config/db";

const PORT = Number(process.env.PORT || 5000);
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("Missing MONGO_URI in .env");
  process.exit(1);
}

(async () => {
  await connectDB(MONGO_URI);
  app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
})();
