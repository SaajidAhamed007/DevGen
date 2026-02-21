import path from 'path';
import fs from 'fs-extra';
import unzipper from 'unzipper';
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const uploadProject = async (req,res)=>{
    try {
        const id = req.uploadId;
        const zipPath = path.join(__dirname, `../uploads/${id}/project.zip`);
        const extractPath = path.join(__dirname, `../uploads/${id}/extracted`);
        await fs.ensureDir(extractPath);
        await new Promise((resolve, reject) => {
        fs.createReadStream(zipPath)
            .pipe(unzipper.Extract({ path: extractPath }))
            .on("finish", resolve)
            .on("error", reject);
        });
        console.log("Extraction completed");

        return res.status(200).json({ message: 'Project uploaded and extracted successfully', projectId: id });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error uploading project' });
    }
}