import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User  from "../models/User.js";
import {inngest} from "../inngest/client.js";

export const signup = async(req, res) => {
    const {email, password, skills=[]} = req.body
    try{
       const hashed = bcrypt.hash(password, 10)
       const user = await User.create({email, password: hashed, skills})
        await inngest.send({
            name: "user/signup",
            data: {
                email
            }
        })
        const token = jwt.sign(
            {
                id: user._id,
                email: user.email,
                role: user.role,
                skills: user.skills
            }, 
            process.env.JWT_SECRET,
        )
        res.json({user, token})
    }
    catch(error){
        res.status(500).json({error:"Signup failed", details: error.message})
    }
}

export const login = async(req, res) => {
    const {email, password} = req.body

    try{
        const user = await User.findOne({email})
        if(!user){
            return res.status(404).json({error: "User not found"})
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if(!isMatch){
            return res.status(400).json({error: "Invalid credentials"})
        }

         const token = jwt.sign(
            {
                id: user._id,
                email: user.email,
                role: user.role,
                skills: user.skills
            }, 
            process.env.JWT_SECRET,
        )
        res.json({user, token})

    }catch(error){
        res.status(500).json({error:"Login failed", details: error.message})
    }
}

export const logout = async(req, res) => {
    try{
        const token = req.headers.authorization?.split("")[1]
        if(!token){
            return res.status(401).json({error: "Unauthorized"})
        }
        jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
            if(error){
                return res.status(401).json({error: "Unauthorized"})
            }
            res.json({message: "Logged out successfully"})
        })
    }
    catch(error){
        res.status(500).json({error:"Logout failed", details: error.message})
    }
}

export const updateUser = async(req, res) => {
    const {skills = [], role, email} = req.body

    try{
        if(req.user?.role == "admin"){
            return res.status(403).json({error: "Forbidden. Admins cannot update their profile through this endpoint."})
        const user = await User.findOne({email})
        if(!user){
            return res.status(404).json({error: "User not found"})
        } 
        await User.updateOne(
            {email},
            {skills: skills.length? skills : user.skills, role}
        )
        return res.json({message: "User updated successfully."})   
        }
    } catch(error){
        res.status(500).json({error: "Update failed", details: error.message})
    }
}

export const getUser = async (req, res) => {
    try{
        if(req.user.role !== "admin"){
            return res.status(403).json({error: "Forbidden"})
        }
        const user = await User.find().select("-password")
        return res.json(users)
    } catch(error){
        res
            .status(500)
            .json({error: "Update failed", details: error.message})
    }
}