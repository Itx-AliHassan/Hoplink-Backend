import linkModel from "../models/link.model.js";

export async function createShortLink(req, res) {
    const { url, isDynamic, isPrivate } = req.body;

    if (!url) return res.status(400).json({ error: "Url is required" })

    try {
        const linkCode = await linkModel.create({ originalUrl: url, isDynamic, isPrivate })
        const link = `${process.env.BASE_URL}${linkCode.shortCode}`;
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

