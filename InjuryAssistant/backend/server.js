require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

// This is the endpoint your React Native app will call
app.post('/api/suggestion', async (req, res) => {
  try {
    // The data from your app (e.g., pain points, injury type) is in req.body
    const injuryData = req.body;

    // Here you would structure the prompt for the AI.
    const prompt = `
      Analyze the following injury data and provide recovery suggestions.
      The user is reporting an injury with the following details:
      - Body Part: ${injuryData.bodyPart}
      - Specific Area: ${injuryData.zone}
      - Pain Severity (1-10): ${injuryData.painLevel}
      - Pain Character: ${injuryData.painTypes.join(', ')}
      - Pain Duration: ${injuryData.painDuration}
      - Pain Frequency: ${injuryData.painFrequency}
      - Pain during motion (1-10): ${injuryData.motionPainLevel}
      - Other Symptoms: ${injuryData.otherSymptoms.join(', ')}
      - User Notes: ${injuryData.notes}

      Please provide a concise and actionable recovery plan, including:
      1.  Immediate first aid recommendations (e.g., R.I.C.E. protocol).
      2.  Recommended exercises or stretches, with simple instructions.
      3.  When to consider seeking professional medical advice.
    `;

    const aiResponse = await axios.post(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GOOGLE_API_KEY}`, {
      contents: [{
        parts: [{
          text: prompt
        }]
      }]
    });

    // The response from Gemini is different, so we need to parse it correctly
    const suggestion = aiResponse.data.candidates[0].content.parts[0].text;
    res.json({ suggestion });

  } catch (error) {
    console.error('Error fetching suggestion from AI service:', error.response ? error.response.data : error.message);
    res.status(500).json({ error: 'Error fetching suggestion' });
  }
});

app.listen(port, () => {
  console.log(`Backend server listening at http://localhost:${port}`);
});
