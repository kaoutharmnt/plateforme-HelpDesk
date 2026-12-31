import { Router } from 'express';
import { registerController, loginController } from '../controllers/authController.js';
import { authenticate } from '../middleware/authenticate.js';
import { User } from '../models/User.js';

const router = Router();

router.post('/register', registerController);
router.post('/login', loginController);
router.get('/me', authenticate, async (req, res) => {
  const user = await User.findById(req.user.userId).select('_id name email role');
  if (!user) return res.status(404).json({ message: 'Utilisateur introuvable' });
  return res.json(user);
});

export default router;