// fixLikeCount.js
import mongoose from "mongoose";
import PostMessage from "./models/PostMessage.js";
import dotenv from "dotenv";

dotenv.config(); // load .env if you’re using it

const CONNECTION_URL =
  process.env.MONGO_URI ||
  "mongodb+srv://rajirajaram17:Raji1706@cluster0.d49lfuz.mongodb.net/memories?retryWrites=true&w=majority&appName=Cluster0";

const fixLikeCounts = async () => {
  try {
    await mongoose.connect(CONNECTION_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("✅ Connected to DB");

    // Ensure likeCount is always a number, default 0 if missing
    const result = await PostMessage.updateMany(
      { $or: [{ likeCount: { $exists: false } }, { likeCount: null }] },
      { $set: { likeCount: 0 } }
    );

    console.log(`👍 Fixed ${result.modifiedCount} documents`);

    mongoose.disconnect();
  } catch (err) {
    console.error("❌ Error fixing likeCount:", err.message);
    process.exit(1);
  }
};

fixLikeCounts();
