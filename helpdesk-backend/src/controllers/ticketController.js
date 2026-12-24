import {
  listTickets,
  findTicketById,
  createTicket,
  updateTicket,
  updateTicketStatus,
  assignTicket,
  deleteTicket,
  addCommentToTicket,
} from '../services/ticketService.js';

function canAccessTicket(ticket, user) {
  if (user.role === 'ADMIN') return true;
  if (user.role === 'USER') {
    return ticket.createdBy?._id?.toString() === user.userId || ticket.createdBy?.toString() === user.userId;
  }
  if (user.role === 'TECHNICIAN') {
    return ticket.assignedTo?._id?.toString() === user.userId || ticket.assignedTo?.toString() === user.userId;
  }
  return false;
}

export async function getAllTickets(req, res) {
  try {
    const result = await listTickets(req.query, req.user);
    return res.json(result);
  } catch {
    return res.status(400).json({ message: 'Requête invalide' });
  }
}

export async function getTicketById(req, res) {
  try {
    const ticket = await findTicketById(req.params.id);
    if (!ticket) return res.status(404).json({ message: 'Ticket introuvable' });
    if (!canAccessTicket(ticket, req.user)) {
      return res.status(403).json({ message: 'Accès interdit' });
    }
    return res.json(ticket);
  } catch {
    return res.status(400).json({ message: 'Requête invalide' });
  }
}

export async function createTicketController(req, res) {
  const { title, description, status, priority, category } = req.body;
  if (!title || !category) {
    return res.status(400).json({ message: 'Le titre et la catégorie sont obligatoires' });
  }

  try {
    const newTicket = await createTicket({
      title,
      description,
      status,
      priority,
      category,
      createdBy: req.user.userId,
    });
    return res.status(201).json(newTicket);
  } catch {
    return res.status(400).json({ message: 'Requête invalide' });
  }
}

export async function updateTicketController(req, res) {
  const { title, description, status, priority, category } = req.body;
  if (!title || !status || !priority) {
    return res.status(400).json({ message: 'Données incomplètes' });
  }

  try {
    const existing = await findTicketById(req.params.id);
    if (!existing) return res.status(404).json({ message: 'Ticket introuvable' });
    if (!canAccessTicket(existing, req.user)) {
      return res.status(403).json({ message: 'Accès interdit' });
    }

    const updated = await updateTicket(req.params.id, {
      title,
      description,
      status,
      priority,
      ...(category ? { category } : {}),
    });
    return res.json(updated);
  } catch {
    return res.status(400).json({ message: 'Requête invalide' });
  }
}

export async function updateTicketStatusController(req, res) {
  const { status } = req.body;
  if (!status) return res.status(400).json({ message: 'Information obligatoire' });

  try {
    const existing = await findTicketById(req.params.id);
    if (!existing) return res.status(404).json({ message: 'Ticket introuvable' });

    const isAssignedTech =
      req.user.role === 'TECHNICIAN' &&
      existing.assignedTo?._id?.toString() === req.user.userId;

    if (req.user.role !== 'ADMIN' && !isAssignedTech) {
      return res.status(403).json({ message: 'Accès interdit' });
    }

    const updated = await updateTicketStatus(req.params.id, status);
    return res.json(updated);
  } catch {
    return res.status(400).json({ message: 'Requête invalide' });
  }
}

export async function assignTicketController(req, res) {
  const { assignedTo } = req.body;
  if (!assignedTo) {
    return res.status(400).json({ message: 'assignedTo est obligatoire' });
  }

  try {
    const updated = await assignTicket(req.params.id, assignedTo);
    if (!updated) return res.status(404).json({ message: 'Ticket introuvable' });
    return res.json(updated);
  } catch {
    return res.status(400).json({ message: 'Requête invalide' });
  }
}

export async function addCommentController(req, res) {
  const { message } = req.body;
  if (!message) return res.status(400).json({ message: 'Le message est obligatoire' });

  try {
    const ticket = await findTicketById(req.params.id);
    if (!ticket) return res.status(404).json({ message: 'Ticket introuvable' });
    if (!canAccessTicket(ticket, req.user)) {
      return res.status(403).json({ message: 'Accès interdit' });
    }

    const comment = await addCommentToTicket({
      ticketId: req.params.id,
      authorId: req.user.userId,
      message,
    });
    return res.status(201).json(comment);
  } catch {
    return res.status(400).json({ message: 'Requête invalide' });
  }
}

export async function deleteTicketController(req, res) {
  try {
    const existing = await findTicketById(req.params.id);
    if (!existing) return res.status(404).json({ message: 'Ticket introuvable' });
    if (req.user.role !== 'ADMIN' && existing.createdBy?._id?.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Accès interdit' });
    }

    await deleteTicket(req.params.id);
    return res.json({ message: 'Ticket supprimé' });
  } catch {
    return res.status(400).json({ message: 'Requête invalide' });
  }
}