import express from 'express';
import { uploadProject } from '../controllers/upload.controller.js';
import upload from '../middlewares/upload.middleware.js';

const router = express.Router();

router.post('/', upload.single('project'), uploadProject);

export default router;