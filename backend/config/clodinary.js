import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
const uploadOnCloudinary = async (filepath) => {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
  try {
    const uploadResult = await cloudinary.uploader //font img -> muler middlewear -> req.file ma nakhi dese -> img public folder ma store kri dese temparary// perment img upload
      .upload(filepath);
    fs.unlinkSync(filepath); // public folder ma image temparay rakhi e delet krsu atle khali cloudinary maj rese
    return uploadResult.secure_url;
  } catch (error) {
    console.log("Cloudinary error:", error.message);
    if (fs.existsSync(filepath)) {
      fs.unlinkSync(filepath);
    }

    throw error;
  }
};

export default uploadOnCloudinary;
