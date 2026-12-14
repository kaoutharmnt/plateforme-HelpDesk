import {
  listTickets,
  findTicketById,
  createTicket,
  updateTicket,
  updateTicketStatus,
  deleteTicket,
} from '../services/ticketService.js';

export async function getAllTickets(req, res) {
  try {
    const result = await listTickets(req.query);
    return res.json(result);
  } catch (error) {
    return res.status(400).json({ message: 'Requête invalide' });
  }
}

// Récupérer un ticket par son _id MongoDB
export async function getTicketById(req, res) {
  try {
    const ticket = await findTicketById(req.params.id);
    if (!ticket) {
      return res.status(404).json({ message: 'Ticket introuvable' });
    }
    return res.json(ticket);
  } catch (error) {
    return res.status(400).json({ message: 'Requête invalide' });
  }
}

// Créer un nouveau ticket
export async function createTicketController(req, res) {
  const { title, description, status, priority } = req.body;

  if (!title) {
    return res.status(400).json({ message: 'Le titre est obligatoire' });
  }

  try {
    const newTicket = await createTicket({
      title,
      description,
      status,
      priority,
    });
    return res.status(201).json(newTicket);
  } catch (error) {
    return res.status(400).json({ message: 'Requête invalide' });
  }
}

// Modifier un ticket (PUT)
export async function updateTicketController(req, res) {
  const { title, description, status, priority } = req.body;

  if (!title || !status || !priority) {
    return res.status(400).json({ message: 'Données incomplètes' });
  }

  try {
    const ticketUpdated = await updateTicket(req.params.id, {
      title,
      description,
      status,
      priority,
    });

    if (!ticketUpdated) {
      return res.status(404).json({ message: 'Ticket introuvable' });
    }
    return res.json(ticketUpdated);
  } catch (error) {
    return res.status(400).json({ message: 'Requête invalide' });
  }
}

// Modifier uniquement le statut d'un ticket (PATCH)
export async function updateTicketStatusController(req, res) {
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ message: 'Information obligatoire' });
  }

  try {
    const ticketUpdated = await updateTicketStatus(req.params.id, status);

    if (!ticketUpdated) {
      return res.status(404).json({ message: 'Ticket introuvable' });
    }
    return res.json(ticketUpdated);
  } catch (error) {
    return res.status(400).json({ message: 'Requête invalide' });
  }
}

// Supprimer un ticket (DELETE)
export async function deleteTicketController(req, res) {
  try {
    const deleted = await deleteTicket(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: 'Ticket introuvable' });
    }
    return res.json({ message: 'Ticket supprimé' });
  } catch (error) {
    return res.status(400).json({ message: 'Requête invalide' });
  }
}