import { Router } from 'express';
import {
  getAllTickets,
  getTicketById,
  createTicketController,
  updateTicketController,
  updateTicketStatusController,
  deleteTicketController,
} from '../controllers/ticketController.js';

const router = Router();

router.get('/', getAllTickets);
router.get('/:id', getTicketById);
router.post('/', createTicketController);
router.put('/:id', updateTicketController);
router.patch('/:id/status', updateTicketStatusController);
router.delete('/:id', deleteTicketController);

export default router;