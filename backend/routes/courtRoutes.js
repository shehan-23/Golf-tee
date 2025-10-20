import express from 'express';
import { createCourt, deleteCourt, getAllCourts, updateCourt } from '../controllers/courtController.js';

const router = express.Router();



// POST create a new court
router.post('/', createCourt);

// GET all courts
router.get('/', getAllCourts);

// PUT update a court by ID
router.put('/:id', updateCourt);


 // ✅ Delete route

router.delete('/:id', deleteCourt);




export default router;
