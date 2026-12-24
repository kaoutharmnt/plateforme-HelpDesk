import { Router } from 'express';
import {
  getAllTickets,
  getTicketById,
  createTicketController,
  updateTicketController,
  updateTicketStatusController,
  assignTicketController,
  addCommentController,
  deleteTicketController,
} from '../controllers/ticketController.js';
import { authenticate } from '../middleware/authenticate.js';
import { authorize } from '../middleware/authorize.js';

const router = Router();

router.use(authenticate);

router.get('/', getAllTickets);
router.get('/:id', getTicketById);
router.post('/', createTicketController);
router.put('/:id', updateTicketController);
router.patch('/:id/status', authorize('TECHNICIAN', 'ADMIN'), updateTicketStatusController);
router.patch('/:id/assign', authorize('ADMIN'), assignTicketController);
router.post('/:id/comments', addCommentController);
router.delete('/:id', deleteTicketController);

export default router;