import express from 'express';
const router = express.Router();

// Upload image to ImgBB
router.post('/upload', async (req, res) => {
  try {
    const { image } = req.body; // expect base64 string without data: prefix or a URL
    const key = process.env.IMGBB_API_KEY;
    if (!key) return res.status(400).json({ message: 'IMGBB_API_KEY not configured' });

    const form = new URLSearchParams();
    form.append('key', key);
    form.append('image', image);

    const resp = await fetch('https://api.imgbb.com/1/upload', {
      method: 'POST',
      body: form
    });
    const data = await resp.json();
    if (!data || !data.data) return res.status(500).json({ message: 'ImgBB upload failed', detail: data });
    res.json({ url: data.data.url, data: data.data });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
