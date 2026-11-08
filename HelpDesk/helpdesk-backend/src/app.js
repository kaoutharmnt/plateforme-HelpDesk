import express from 'express';
import { tickets } from './data/tickets.js';
import { 
    getOpenTickets, 
    getHighPriorityTickets, 
    getTicketById, 
    getTicketByTitle
} from './utils/ticketUtils.js';

const app = express();

//ROUTES
// 1. GET / - Accueil
app.get('/', (req, res) => {
    return res.json({ name: 'HelpDesk API', version: '1.0' });
});

// 2. GET /api/tickets - Lister tous les tickets ou filtrer (status / priority)
app.get('/api/tickets', (req, res) => {
    const { status, priority } = req.query;
    let result = tickets;
    
    if (status) result = result.filter(t => t.status === status);
    if (priority) result = result.filter(t => t.priority === priority);
    
    return res.json(result);
});

// 3. GET /api/tickets/:id - Obtenir un ticket par son ID
app.get('/api/tickets/:id', (req, res) => {
    const id = Number(req.params.id);
    const ticket = tickets.find(ticket => ticket.id === id);
    
    if (!ticket) {
        return res.status(404).json({ message: 'Ticket introuvable' });
    }
    
    return res.json(ticket);
});

// 4. POST /api/tickets - Créer un nouveau ticket
app.post('/api/tickets', (req, res) => {
    const { title, priority = 'MEDIUM', createdBy } = req.body;
    
    if (!title || !createdBy) {
        return res.status(400).json({
            message: 'title et createdBy sont obligatoires'
        });
    }

    const id = Math.max(...tickets.map(t => t.id), 0) + 1;
    const newTicket = {
        id,
        title,
        status: 'OPEN',
        priority,
        createdBy
    };

    tickets.push(newTicket);
    return res.status(201).json(newTicket);
});

// 5. PUT /api/tickets/:id - Remplacer complètement un ticket
app.put('/api/tickets/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = tickets.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'Ticket introuvable' });
    }

    const { title, status, priority, createdBy } = req.body;

    if (!title || !status || !priority || !createdBy) {
        return res.status(400).json({ message: 'Données incomplètes' });
    }

    tickets[index] = { id, title, status, priority, createdBy };
    return res.json(tickets[index]);
});

// 6. PATCH /api/tickets/:id/status - Modifier uniquement le statut d'un ticket
app.patch('/api/tickets/:id/status', (req, res) => {
    const id = Number(req.params.id);
    const ticket = tickets.find(t => t.id === id);

    if (!ticket) {
        return res.status(404).json({ message: 'Ticket introuvable' });
    }

    const { status } = req.body;

    if (!status) {
        return res.status(400).json({ message: 'status obligatoire' });
    }

    ticket.status = status;
    return res.json(ticket);
});

// 7. DELETE /api/tickets/:id - Supprimer un ticket
app.delete('/api/tickets/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = tickets.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'Ticket introuvable' });
    }

    const [deletedTicket] = tickets.splice(index, 1);
    return res.json({
        message: 'Ticket supprimé',
        ticket: deletedTicket
    });
});



console.log("Tous les tickets:", tickets);
console.log("Tickets ouverts", getOpenTickets(tickets));
console.log("High Priority", getHighPriorityTickets(tickets));
console.log("Ticket 2", getTicketById(tickets, 2));

export default app;