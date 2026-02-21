import multer from "multer";
import { v4 as uuidv4 } from "uuid";
import path from "path";
import fs from "fs-extra";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const storage = multer.diskStorage({
    destination: async (req, file, cb) => {
        const id = uuidv4()
        req.uploadId = id;
        const uploadPath = path.join(__dirname, `../uploads/${id}`);
        await fs.ensureDir(uploadPath);
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        cb(null,"project.zip");
    }
})

export default multer({ storage: storage });