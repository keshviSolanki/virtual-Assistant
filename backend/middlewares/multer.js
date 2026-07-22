//temp storage for image public folder chhe cloudinary ma jse aaythi
//img backend setup
import multer from "multer";

const storage = multer.diskStorage({
  destination: (req, File, callback) => {
    callback(null, "./public"); /// error-null, destination-public folder
  },
  filename: (req, file, callback) => {
    callback(null, file.originalname); /// error-null, destination-public folder
  },
});

const upload = multer({ storage });

export default upload;
