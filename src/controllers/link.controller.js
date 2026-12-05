import { getAuth } from "@clerk/express";
import linkModel from "../models/link.model.js";
import UserModel from "../models/user.model.js";
import { linkSchema } from "../zod/link.schema.js";
import { nanoid } from "nanoid";

export async function createShortLink(req, res) {
    const { isAuthenticated, userId } = getAuth(req)
    if (!isAuthenticated) return res.status(401).json({ message: "User is not authenticated", error: "Unauthorized" });

    const user = await UserModel.findOne({ clerkId: userId });
    if (!user) return res.status(404).json({ message: "User not found on mongoDB", error: "User not found" });

    const { url, isDynamic, isPrivate } = req.body;

    if (!url) return res.status(400).json({ error: "Url is required" })

    try {
        const shortCode = nanoid(7);
        const shortLink = `${process.env.BASE_URL}/redirect/${shortCode}`;
        const linkData = { originalUrl: url, shortCode, userId: user._id, isDynamic, isPrivate, shortLink };

        const { success, error } = linkSchema.safeParse(linkData);
        if (!success) {
            const errors = error.errors.map(err => err.message);
            return res.status(400).json({ message: "zod Validation failed", errors });
        }

        const link = await linkModel.create(linkData);

        return res.status(201).json({ message: "Short link created successfully", link });
    } catch (error) {
        return res.status(500).json({ error: "Got an error while creating the short link", error: error.message });
    }
}

export async function redirectUser(req, res) {
    const { shortCode } = req.params;

    if (!shortCode) return res.status(400).json({ message: "Code is messing", error: "Code is required" });

    try {
        const link = await linkModel.findOne({ shortCode });
        if (!link) return res.status(404).json({ message: "This link is invalid OR expired", error: "Link not found" });

        link.clicks += 1;
        await link.save();

        return res.redirect(link.originalUrl);
    } catch (error) {
        return res.status(500).json({ message: "Got an error while redirecting the user", error: error.message });
    }
}

export async function getUserLinks(req, res) {
    const { isAuthenticated, userId } = getAuth(req)
    if (!isAuthenticated) return res.status(401).json({ message: "User is not authenticated", error: "Unauthorized" });

    try {
        const user = await UserModel.findOne({ clerkId: userId });
        if (!user) return res.status(404).json({ message: "User not found on mongoDB", error: "User not found" });

        const links = await linkModel.find({ userId: user._id });
        return res.status(200).json({ message: "Links fetched successfully", links });
    } catch (error) {
        return res.status(500).json({ message: "Got an error while fetching the user's links", error });
    }
}

export async function updateShortLink(req, res) {
    const { isAuthenticated, userId } = getAuth(req)

    if (!isAuthenticated) return res.status(401).json({ message: "User is not authenticated", error: "Unauthorized" });

    const { shortCode } = req.params
    const { url, isDynamic, isPrivate } = req.body

    const user = await UserModel.findOne({ clerkId: userId });
    if (!user) return res.status(404).json({ message: "User not found", error: "User not found" });

    const link = await linkModel.findOne({ shortCode, userId: user._id });
    if (!link) return res.status(404).json({ message: "Link not found", error: "Link not found" });

    const { success, error } = linkSchema.safeParse({ originalUrl: url, isDynamic, isPrivate });
    if (!success) {
        const errors = error.errors.map(err => err.message);
        return res.status(400).json({ message: "Validation failed", errors });
    }

    link.originalUrl = url || link.originalUrl
    link.isDynamic = isDynamic || link.isDynamic
    link.isPrivate = isPrivate || link.isPrivate

    await link.save()

    return res.status(200).json({ message: "Link updated successfully", link });
}

export async function deleteShortLink(req, res) {
    const { isAuthenticated, userId } = getAuth(req)
    if (!isAuthenticated) return res.status(401).json({ message: "User is not authenticated", error: "Unauthorized" });

    const { shortCode } = req.params
    if (!shortCode) return res.status(400).json({ message: "Short code is required", error: "Short code is required" });

    const user = await UserModel.findOne({ clerkId: userId });
    if (!user) return res.status(404).json({ message: "User not found", error: "User not found" });

    const link = await linkModel.findOneAndDelete({ shortCode, userId: user._id });
    if (!link) return res.status(404).json({ message: "Link not found", error: "Link not found" });

    return res.status(200).json({ message: "Link deleted successfully", link });
}

export async function getSingleLink(req, res) {
    const { isAuthenticated, userId } = getAuth(req)
    if (!isAuthenticated) return res.status(401).json({ message: "User is not authenticated", error: "Unauthorized" });

    const { shortCode } = req.params
    if (!shortCode) return res.status(400).json({ message: "Short code is required", error: "Short code is required" });

    const user = await UserModel.findOne({ clerkId: userId });
    if (!user) return res.status(404).json({ message: "User not found", error: "User not found" });

    const link = await linkModel.findOne({ shortCode, userId: user._id }).select("-userId -__v -shortCode");
    if (!link) return res.status(404).json({ message: "Link not found", error: "Link not found" });

    return res.status(200).json({ message: "Link stats fetched successfully", link })
}

export async function getLinkStats(req, res) {
    const { isAuthenticated, userId } = getAuth(req)
    if (!isAuthenticated) return res.status(401).json({ message: "User is not authenticated", error: "Unauthorized" });

    const user = await UserModel.findOne({ clerkId: userId });
    if (!user) return res.status(404).json({ message: "User not found", error: "User not found" });

    const links = await linkModel.find({ userId: user._id }).select("-userId -__v -shortCode");
    if (!links) return res.status(404).json({ message: "Link not found", error: "Link not found" });

    return res.status(200).json({ message: "Link stats fetched successfully", links })
}
