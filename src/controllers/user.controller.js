import { clerkClient, getAuth } from "@clerk/express";
import UserModel from "../models/user.model";
import { userSchema } from "../zod/link.schema";

export async function registerUser(req, res) {
    const { isAuthenticated, userId } = getAuth(req)

    if (!isAuthenticated) return res.status(401).json({ message: "User is not authenticated", error: "Unauthorized" });

    try {
        const clerkUser = await clerkClient.users.getUser(userId)
        // const clerkUser = await clerkClient.users.getUser("user_3N31gdSvyaDgvRkWdpaNponpTXY")

        const user = await UserModel.create({
            clerkId: clerkUser.id,
            firstName: clerkUser.firstName,
            lastName: clerkUser.lastName,
            email: clerkUser.emailAddresses[0].emailAddress,
            imageUrl: clerkUser.imageUrl,
        })

        const { success, error } = userSchema.safeParse(user)

        if (!success) {
            const errors = error.errors.map(err => err.message);
            return res.status(400).json({ message: "zod Validation failed", errors });
        }

        return res.status(201).json({ message: "User registered successfully", user });

    } catch (error) {
        return res.status(500).json({ message: "Got an error while registering the user", error: error.message });
    }
}

export async function getUser(req, res) {
    const { isAuthenticated, userId } = getAuth(req)

    if (!isAuthenticated) return res.status(401).json({ message: "User is not authenticated", error: "Unauthorized" });

    try {
        const user = await UserModel.findOne({ clerkId: userId });
        if (!user) return res.status(404).json({ message: "User not found", error: "User not found" });

        return res.status(200).json({ message: "User fetched successfully", user });
    } catch (error) {
        return res.status(500).json({ message: "Got an error while fetching the user", error: error.message });
    }
}

export async function updateUser(req, res) {
    const { isAuthenticated, userId } = getAuth(req)

    if (!isAuthenticated) return res.status(401).json({ message: "User is not authenticated", error: "Unauthorized" });

    const { firstName, lastName, email } = req.body

    try {
        const user = await UserModel.findOne({ clerkId: userId });
        if (!user) return res.status(404).json({ message: "User not found", error: "User not found" });

        

        user.firstName = firstName || user.firstName
        user.lastName = lastName || user.lastName
        user.email = email || user.email

        await user.save()

        return res.status(200).json({ message: "User updated successfully", user });
    } catch (error) {
        return res.status(500).json({ message: "Got an error while updating the user", error: error.message });
    }
}