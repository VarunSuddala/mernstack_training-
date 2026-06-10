const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./models/User");

dotenv.config();

const seedUsers = [
  { name: "Alice Admin",   email: "alice@test.com",  password: "password123", role: "admin"  },
  { name: "Eddie Editor",  email: "eddie@test.com",  password: "password123", role: "editor" },
  { name: "Victor Viewer", email: "victor@test.com", password: "password123", role: "viewer" },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    await User.deleteMany({});
    console.log("Existing users cleared");

    for (const userData of seedUsers) {
      const user = new User(userData);
      await user.save();
      console.log(`Created ${user.role}: ${user.email}`);
    }

    console.log("Seeding complete! Test users:");
    console.log("   alice@test.com  | password123 | admin");
    console.log("   eddie@test.com  | password123 | editor");
    console.log("   victor@test.com | password123 | viewer");

    process.exit(0);
  } catch (err) {
    console.error("Seeding failed:", err.message);
    process.exit(1);
  }
};

seed();
