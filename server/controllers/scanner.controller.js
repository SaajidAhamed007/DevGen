import path from 'path';
import { scanDirectory } from '../services/fileScanner.service.js';
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const scanProject = async (req,res)=>{
    try {
        const id = req.params.id;

        const extractPath = path.join(__dirname, `../uploads/${id}/extracted`);
        const files = await scanDirectory(extractPath,extractPath);
        
        return res.status(200).json({ totalFiles: files.length, files });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error scanning project' });
    }
}