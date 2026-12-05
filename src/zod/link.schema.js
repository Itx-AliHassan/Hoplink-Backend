import z from "zod";

export const linkSchema = z.object({
    originalUrl: z.url({
        protocols: ["http", "https"],
        message: "Invalid URL format. Please provide a valid URL starting with http:// or https://",
        pattern: /^https?:\/\/.+/,
    }),
    isDynamic: z.boolean(),
    isPrivate: z.boolean()
})

export const userSchema = z.object({
    clerkId: z.string().message("Clerk ID is required"),
    firstName: z.string(),
    lastName: z.string(),
    imageUrl: z.string(),
    email: z.email()
})