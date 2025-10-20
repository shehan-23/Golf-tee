import supabase from '../config/supabaseClient.js';

// Get all favorites for a user
export const getFavorites = async (userId) => {
  const { data, error } = await supabase
    .from('favorites')
    .select('*')
    .eq('user_id', userId);

  if (error) {
    console.error('DB error in getFavorites:', error);
    throw error;
  }
  return data;
};

// Add a new favorite
export const addFavorite = async (userId, courtId) => {
  const { data, error } = await supabase
    .from('favorites')
    .insert([{ user_id: userId, court_id: courtId }])
    .select();

  if (error) {
    console.error('DB error in addFavorite:', error);
    throw error;
  }
  return data[0];
};

// Remove a favorite
export const removeFavorite = async (userId, courtId) => {
  const { data, error } = await supabase
    .from('favorites')
    .delete()
    .eq('user_id', userId)
    .eq('court_id', courtId)
    .select();

  if (error) {
    console.error('DB error in removeFavorite:', error);
    throw error;
  }
  return data[0];
};
