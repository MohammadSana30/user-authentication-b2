import exp from "express";
import UserModel from "../models/userModel.js";
import { hash, compare } from "bcryptjs";

const userRouter = exp.Router();

userRouter.post("/users", async (req, res) => {

    // 1. Hash the password
    let hashedPassword = await hash(req.body.password, 10);

    // 2. Create user with hashed password
    let users = await UserModel.create({
        name: req.body.name,
        email: req.body.email,
        password: hashedPassword
    });

    // 3. Send response
    res.status(201).json({
        success: true,
        message: "User created successfully",
        data: users
    });
});

userRouter.get("/users", async (req, res) => {

    let users = await UserModel.find();

    res.status(200).json({
        success: true,
        message: "Users retrieved successfully",
        data: users
    });
});

userRouter.post("/users/login", async (req, res) => { 
    let userCredObj=req.body;
    let userInDb = await UserModel.findOne({
        email: userCredObj.email
    });
    if(userInDb==null){
        res.status(404).json({
            success: false,
            message: "Invalid email"
        });
    } else {
        let isPasswordMatched = await compare(userCredObj.password, userInDb.password);
        if (!isPasswordMatched) {
            res.status(401).json({
                success: false,
                message: "Invalid password"
            });
        } else {
            res.status(200).json({
                success: true,
                message: "Login successful",
                data: userInDb
            });
        }
    }
});

export default userRouter;