import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
    {
        username: String,
        password: String,
    },
    {
        collection: "users", // Explicitly use the users collection
    }
);

const User = mongoose.models.User || mongoose.model("User", UserSchema);

export default User;