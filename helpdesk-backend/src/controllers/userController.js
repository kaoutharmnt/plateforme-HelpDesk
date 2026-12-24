import { listUsers, updateUserRole } from '../services/userService.js';

const ALLOWED_ROLES = ['USER', 'TECHNICIAN', 'ADMIN'];

export async function getUsersController(req, res) {
  try {
    const users = await listUsers();
    return res.json(users);
  } catch {
    return res.status(400).json({ message: 'Requête invalide' });
  }
}

export async function updateUserRoleController(req, res) {
  const { role } = req.body;
  if (!role || !ALLOWED_ROLES.includes(role)) {
    return res.status(400).json({ message: 'Rôle invalide' });
  }

  try {
    const updated = await updateUserRole(req.params.id, role);
    if (!updated) {
      return res.status(404).json({ message: 'Utilisateur introuvable' });
    }
    return res.json(updated);
  } catch {
    return res.status(400).json({ message: 'Requête invalide' });
  }
}