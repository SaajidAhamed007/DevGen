import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const IGNORE_DIRS = ['node_modules', '.git', 'dist', 'build', 'out', 'coverage'];
const VALID_EXTENSIONS = ['.js', '.jsx', '.ts', '.tsx', '.html', '.css', '.scss', '.json'];

export const scanDirectory = async (dirPath,basePath) => {
    let results = [];
    const items = await fs.readdir(dirPath);

    for (const item of items) {
        const fullPath = path.join(dirPath, item);
        const relativePath = path.relative(basePath, fullPath);
        const stat = await fs.stat(fullPath);
        if (stat.isDirectory()) {
            if (IGNORE_DIRS.includes(item))continue;
            const nestedFiles = await scanDirectory(fullPath,basePath);
            results = results.concat(nestedFiles);
        } else {
            const ext = path.extname(item);

            if(!VALID_EXTENSIONS.includes(ext))continue;
            const content = await fs.readFile(fullPath, 'utf-8');

            results.push({ 
                name: item,
                path: relativePath,
                extension: ext,
                size: stat.size,
                lines: content.split('\n').length,
                content
             });
        }
    }
    return results;
}