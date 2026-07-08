import express from 'express';
import { getContentByType, saveContentByType } from '../utils/store.js';

const router = express.Router();

router.get('/:type', async (req, res) => {
  try {
    const content = await getContentByType(req.params.type);
    res.json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/:type', async (req, res) => {
  try {
    const content = await saveContentByType(req.params.type, req.body);
    res.json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
