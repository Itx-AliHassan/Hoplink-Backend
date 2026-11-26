import linkModel from "../models/links.model.js";

export async function createShortLink(req, res) {
    const { Url, isDynamic, isPrivate } = req.body;

    if (!Url) return res.status(400).json({ error: "Url is required" })

    try {
        const linkCode = await linkModel.create({ Url, isDynamic, isPrivate })
        const link = `${process.env.BASE_URL}${linkCode.shortCode}`;
        return res.status(201).json({ message: "Short link created successfully", link });
    } catch (error) {
        return res.status(500).json({ error: "Got an error while creating the short link", error: error.message });
    }
}

export async function redirectTheLink(req, res) {
    const { shortCode } = req.params;

    if (!shortCode) return res.status(400).json({ error: "This link is invalid OR expired" });

    try {
        const link = await linkModel.findOne({ shortCode });
        if (!link) return res.status(404).json({ error: "This link is invalid OR expired" });

        link.clicks += 1;
        await link.save();

        return res.redirect(link.originalUrl);
    } catch (error) {

    }
}

