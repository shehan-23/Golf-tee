import { addFavorite, getFavorites, removeFavorite } from '../models/favoriteModel.js';

export const fetchFavorites = async (req, res) => {
  try {
    const userId = req.user.id;
    const favorites = await getFavorites(userId);
    res.json(favorites);
  } catch (err) {
    console.error('fetchFavorites error:', err);
    res.status(500).json({ error: err.message });
  }
};

export const createFavorite = async (req, res) => {
  try {
    const userId = req.user.id;
    const { courtId } = req.body;
    if (!courtId) return res.status(400).json({ error: 'courtId is required' });

    const favorite = await addFavorite(userId, courtId);
    res.status(201).json(favorite);
  } catch (err) {
    console.error('createFavorite error:', err);
    res.status(500).json({ error: err.message });
  }
};

export const deleteFavorite = async (req, res) => {
  try {
    const userId = req.user.id;
    const { courtId } = req.params;

    const favorite = await removeFavorite(userId, courtId);
    if (!favorite) return res.status(404).json({ error: 'Favorite not found' });

    res.json({ message: 'Favorite removed', favorite });
  } catch (err) {
    console.error('deleteFavorite error:', err);
    res.status(500).json({ error: err.message });
  }
};
