import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

const configureCloudinary = () => {
    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME?.trim(),
        api_key: process.env.CLOUDINARY_API_KEY?.trim(),
        api_secret: process.env.CLOUDINARY_API_SECRET?.trim()
    });
};

const safeUnlink = (filePath) => {
    if (filePath && fs.existsSync(filePath)) {
        try {
            fs.unlinkSync(filePath);
        } catch (unlinkError) {
            console.warn("Failed to remove temp file:", unlinkError.message);
        }
    }
};

const uploadToCloudinary = async (localFilepath, resourceType = "auto") => {
    try {
        if (!localFilepath) return null;

        configureCloudinary();

        const result = await cloudinary.uploader.upload(localFilepath, {
            resource_type: resourceType,
        });

        safeUnlink(localFilepath);
        return result;
    } catch (error) {
        safeUnlink(localFilepath);
        console.error("Error uploading file to Cloudinary:", error);
        return null;
    }
};

export { uploadToCloudinary };