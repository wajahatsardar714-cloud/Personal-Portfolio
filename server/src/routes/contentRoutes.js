import express from 'express';
import { getContentByType, saveContentByType } from '../utils/store.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/:type', async (req, res) => {
  try {
    const data = await getContentByType(req.params.type);
    res.json(data || {});
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Protected: only authenticated users can update content
router.post('/:type', requireAuth, async (req, res) => {
  try {
    const data = await saveContentByType(req.params.type, req.body);
    res.json({ type: req.params.type, data });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
