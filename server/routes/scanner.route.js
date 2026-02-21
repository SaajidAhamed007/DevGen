import express from 'express';
import { scanProject } from '../controllers/scanner.controller.js';

const router = express.Router();

router.get('/:id', scanProject);

export default router;