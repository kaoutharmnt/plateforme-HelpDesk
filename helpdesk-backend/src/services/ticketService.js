import { Ticket } from '../models/Ticket.js';
import { Comment } from '../models/Comment.js';

export async function listTickets({ status, priority } = {}, user) {
  const filter = {};
  if (status) filter.status = status;
  if (priority) filter.priority = priority;

  if (user.role === 'USER') {
    filter.createdBy = user.userId;
  } else if (user.role === 'TECHNICIAN') {
    filter.assignedTo = user.userId;
  }

  return await Ticket.find(filter)
    .populate('createdBy', 'name email role')
    .populate('assignedTo', 'name email role')
    .populate('category', 'name')
    .sort({ createdAt: -1 });
}

export async function findTicketById(id) {
  return await Ticket.findById(id)
    .populate('createdBy', 'name email role')
    .populate('assignedTo', 'name email role')
    .populate('category', 'name');
}

export async function createTicket(ticketData) {
  return await Ticket.create({
    title: ticketData.title,
    description: ticketData.description ?? '',
    status: ticketData.status,
    priority: ticketData.priority,
    createdBy: ticketData.createdBy,
    assignedTo: null, // jamais assigné à la création publique
    category: ticketData.category,
  });
}

export async function updateTicket(id, ticketData) {
  return await Ticket.findByIdAndUpdate(id, ticketData, {
    new: true,
    runValidators: true,
  });
}

export async function updateTicketStatus(id, status) {
  return await Ticket.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  );
}

export async function assignTicket(id, technicianId) {
  return await Ticket.findByIdAndUpdate(
    id,
    { assignedTo: technicianId },
    { new: true, runValidators: true }
  )
    .populate('createdBy', 'name email role')
    .populate('assignedTo', 'name email role')
    .populate('category', 'name');
}

export async function deleteTicket(id) {
  return await Ticket.findByIdAndDelete(id);
}

export async function addCommentToTicket({ ticketId, authorId, message }) {
  const comment = await Comment.create({
    ticket: ticketId,
    author: authorId,
    message,
  });
  return await comment.populate('author', 'name email role');
}