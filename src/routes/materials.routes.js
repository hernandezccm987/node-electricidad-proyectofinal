import { Router } from 'express';
import {
  getAllMaterials,
  getMaterialById,
  createMaterial,
  deleteMaterial
} from '../controllers/materials.controller.js';
import { verifyToken } from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/', getAllMaterials);
router.get('/:id', getMaterialById);
router.post('/create', verifyToken, createMaterial);
router.delete('/:id', verifyToken, deleteMaterial);

export default router;