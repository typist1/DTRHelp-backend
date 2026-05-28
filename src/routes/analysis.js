const express = require('express');
const router = express.Router();
const OpenAI = require('openai');
const Analysis = require('../models/Analysis');

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Get cached analysis or compute + cache it
router.post('/analyze', async (req, res) => {
  try {
    const { dataId, data } = req.body;

    const cached = await Analysis.findOne({ dataId });
    if (cached) return res.json({ summary: cached.summary, cached: true });

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: 'You are a helpful assistant that summarizes data.' },
        { role: 'user', content: `Analyze and summarize this data: ${JSON.stringify(data)}` },
      ],
    });

    const summary = completion.choices[0].message.content;
    await Analysis.create({ dataId, summary });

    res.json({ summary, cached: false });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
