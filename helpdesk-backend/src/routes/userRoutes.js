import { Router } from 'express';
import { getUsersController, updateUserRoleController } from '../controllers/userController.js';
import { authenticate } from '../middleware/authenticate.js';
import { authorize } from '../middleware/authorize.js';

const router = Router();

router.use(authenticate, authorize('ADMIN'));

router.get('/', getUsersController);
router.patch('/:id/role', updateUserRoleController);

export default router;