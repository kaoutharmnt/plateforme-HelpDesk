import { Category } from '../models/Category.js';

export async function listCategories() {
  return await Category.find().sort({ name: 1 });
}

export async function createCategory(data) {
  return await Category.create({
    name: data.name,
    description: data.description ?? '',
  });
}