import express from "express";
import supabase from "../supabaseClient.js"; // update path
const router = express.Router();

router.get("/bookings", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("bookings")
      .select(`
        id,
        user_id,
        golfcourt_id,
        court_name,
        date,
        time,
        duration_minutes,
        players_count,
        non_players_count,
        status,
        payment_status,
        created_at,
        users (
          id,
          name,
          email
        ),
        golf_courts (
          id,
          court_name
        )
      `)
      .order("created_at", { ascending: false });

    if (error) return res.status(500).json({ error });

    return res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
