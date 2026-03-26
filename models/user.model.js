import mongoose from "mongoose";

//what does user schema need ,first thing is Email, password

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true, //remove extra spaces
    },
    email: {
      type: String,
      unique: true, //must be unique
      lowercase: true, //Avoid duplicate emails
      trim: true,
      required: true,
    },
    password: {
      type: String,

      required: true,
      minlength: 6, //giving password restrictions
    },
  },
  { timestamps: true },
);

const User = mongoose.model("User", userSchema);

export default User;
