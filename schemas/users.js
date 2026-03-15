let mongoose = require("mongoose");
let userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      unique: [true, "username khong duoc trung"],
      required: [true, "username khong duoc rong"],
    },
    password: {
      type: String,
      required: [true, "password khong duoc rong"],
    },
    email: {
      type: String,
      required: [true, "email khong duoc rong"],
      unique: [true, "email khong duoc trung"],
    },
    fullName: {
      type: String,
      default: "",
    },
    avatarUrl: {
      type: String,
      default: "https://i.sstatic.net/l60Hf.png",
    },
    status: {
      type: Boolean,
      default: false,
    },
    role: {
      type: mongoose.Types.ObjectId,
      ref: "role",
    },
    loginCount: {
      type: Number,
      default: 0,
      min: [0, "loginCount khong duoc nho hon 0"],
    },
  },
  {
    timestamps: true,
  },
);
module.exports = new mongoose.model("user", userSchema);
