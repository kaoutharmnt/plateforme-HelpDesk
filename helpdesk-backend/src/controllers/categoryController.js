import { listCategories, createCategory } from '../services/categoryService.js';

export async function getCategoriesController(req, res) {
  try {
    const categories = await listCategories();
    return res.json(categories);
  } catch {
    return res.status(400).json({ message: 'Requête invalide' });
  }
}

export async function createCategoryController(req, res) {
  const { name, description } = req.body;
  if (!name) {
    return res.status(400).json({ message: 'Le nom de catégorie est obligatoire' });
  }

  try {
    const category = await createCategory({ name, description });
    return res.status(201).json(category);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'Catégorie déjà existante' });
    }
    return res.status(400).json({ message: 'Requête invalide' });
  }
}