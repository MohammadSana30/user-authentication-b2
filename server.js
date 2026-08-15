import exp from "express";
import { connect } from "mongoose";

import userRouter from "./APIs/userApi.js";
import adminRouter from "./APIs/adminApi.js";

const app = exp();

// Body parser middleware
app.use(exp.json());

app.use("/user-Api", userRouter);
app.use("/admin-Api", adminRouter);

async function connectDB() {
    try {
        await connect("mongodb://localhost:27017/user-authentication-b2");

        console.log("MongoDB connected successfully");

        app.listen(4000, () => {
            console.log("Server is running on port 4000");
        });

    } catch (err) {
        console.log("MongoDB connection failed");
        console.log(err);
    }
}

connectDB();

// Error handling middleware
app.use((err, req, res, next) => {
    console.log("Error:", err.message);
    console.log("Error:", err.name);
    console.error("Error:", err.stack);

    res.json({
        success: false,
        message: err.message
    });
});