const mongoose = require("mongoose");

const dbConnect = async (URI) => {
  try {
    await mongoose.connect(URI);
    console.log("✔ Database connected");
  } catch (error) {
    console.log("❌ Database not Connected", error);
  }
};

module.exports = dbConnect;
