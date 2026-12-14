import { Ticket } from '../models/ticket.js';

export async function listTickets({ status, priority } = {}) {
  const filter = {};
  if (status) {
    filter.status = status;
  }
  if (priority) {
    filter.priority = priority;
  }
  return await Ticket.find(filter);
}

export async function findTicketById(id) {
  return await Ticket.findById(id);
}

export async function createTicket(ticketData) {
  return await Ticket.create({
    title: ticketData.title,
    description: ticketData.description,
    status: ticketData.status,
    priority: ticketData.priority,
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
    {
      new: true,
      runValidators: true,
    }
  );
}

export async function deleteTicket(id) {
  return await Ticket.findByIdAndDelete(id);
}