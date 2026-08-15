// import exp from "express";
// import {connect} from 'mongoose';
// const app = exp();
// export const adminRouter = exp.Router();



import exp from "express";
import UserModel from "../models/userModel.js";

const adminRouter = exp.Router();

adminRouter.get("/users", async (req, res) => {
    const users = await UserModel.find();

    res.status(200).json({
        success: true,
        data: users
    });
});

export default adminRouter;