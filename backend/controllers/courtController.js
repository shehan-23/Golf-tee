import supabase from '../config/supabaseClient.js';
import { getWeather } from '../services/weatherService.js';

const TABLE_NAME = 'golf_courts'; // consistent table name

// Get all courts with weather
export const getAllCourts = async (req, res) => {
  try {
    const { data: courts, error } = await supabase.from(TABLE_NAME).select('*');
    if (error) throw error;

    const courtsWithWeather = await Promise.all(
      courts.map(async (court) => {
        if (court.latitude && court.longitude) {
          const weather = await getWeather(court.latitude, court.longitude);
          return { ...court, weather };
        }
        return court;
      })
    );

    res.json({ courts: courtsWithWeather });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Create a new court
export const createCourt = async (req, res) => {
  try {
    const { court_name, location, max_players, open_time, close_time, latitude, longitude } = req.body;
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .insert([{ court_name, location, max_players, open_time, close_time, latitude, longitude }])
      .select();

    if (error) return res.status(400).json({ error: error.message });

    res.status(201).json({ message: 'Court created', court: data[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update a court
export const updateCourt = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const { data, error } = await supabase
      .from(TABLE_NAME)
      .update(updates)
      .eq('id', id)
      .select();

    if (error) return res.status(400).json({ error: error.message });
    if (!data || data.length === 0) return res.status(404).json({ error: 'Court not found' });

    res.json({ message: 'Court updated', court: data[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete a court
export const deleteCourt = async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from(TABLE_NAME)
      .delete()
      .eq('id', id)
      .select();

    if (error) throw error;
    if (!data || data.length === 0) return res.status(404).json({ error: 'Court not found' });

    res.json({ message: 'Court deleted successfully', deletedCourt: data[0] });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
