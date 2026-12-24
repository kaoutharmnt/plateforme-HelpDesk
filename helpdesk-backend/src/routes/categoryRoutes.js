import { Router } from 'express';
import { getCategoriesController, createCategoryController } from '../controllers/categoryController.js';
import { authenticate } from '../middleware/authenticate.js';
import { authorize } from '../middleware/authorize.js';

const router = Router();

router.use(authenticate);

router.get('/', getCategoriesController);
router.post('/', authorize('ADMIN'), createCategoryController);

export default router;