const Groq = require("groq-sdk");

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

const generateTravelPlan = async (travelData) => {
    try {
        const {
            destination,
            days,
            budget,
            interest,
            travelers,
            travelType,
            startingCity
        } = travelData;
        const prompt = `
You are an expert AI Travel Planner.

Generate ONLY valid JSON.

Plan a trip using:

Destination: ${destination}
Starting City: ${startingCity}
Duration: ${days} days
Budget: ₹${budget}
Interest: ${interest}
Travelers: ${travelers}
Travel Type: ${travelType}

Return ONLY this JSON structure:

{
  "tripSummary": {
    "destination": "",
    "startingCity": "",
    "duration": "",
    "travelers": "",
    "travelType": "",
    "bestTimeToVisit": "",
    "estimatedBudget": ""
  },

  "dayWisePlan": [
    {
      "day": 1,
      "title": "",
      "morning": [],
      "afternoon": [],
      "evening": []
    }
  ],

  "hotelRecommendations": [
    {
      "name": "",
      "pricePerNight": "",
      "rating": "",
      "location": ""
    }
  ],

  "foodRecommendations": [
    {
      "restaurant": "",
      "mustTry": "",
      "averageCost": ""
    }
  ],

  "mustVisitPlaces": [
    {
      "name": "",
      "whyVisit": ""
    }
  ],

  "budgetBreakdown": {
    "hotel": "",
    "food": "",
    "transport": "",
    "activities": "",
    "shopping": "",
    "total": ""
  },

  "packingChecklist": [],

  "travelTips": [],

  "emergencyNumbers": {
    "police": "100",
    "ambulance": "108"
  }
}

Return ONLY JSON.
No explanation.
No markdown.
`;

        const chatCompletion = await groq.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 0.7,
        });

        let response =
            chatCompletion.choices[0].message.content;

        response = response
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        try {
            return JSON.parse(response);
        } catch {
            return {
                rawResponse: response
            };
        }

    } catch (error) {
        console.error("AI Service Error:", error);
        throw error;
    }
};

module.exports = {
    generateTravelPlan,
};