import { registerUser, loginUser } from '../services/authService.js';

export async function registerController(req, res) {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Nom, email et mot de passe requis' });
  }

  try {
    const user = await registerUser({ name, email, password });
    return res.status(201).json(user);
  } catch (error) {
    return res.status(error.status || 400).json({ message: error.message || 'Requête invalide' });
  }
}

export async function loginController(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email et mot de passe requis' });
  }

  try {
    const result = await loginUser({ email, password });
    return res.json(result);
  } catch (error) {
    return res.status(error.status || 400).json({ message: error.message || 'Requête invalide' });
  }
}