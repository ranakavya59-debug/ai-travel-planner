const { generateTravelPlan: generateAITravelPlan } = require("../services/aiService");

exports.generateTravelPlan = async (req, res) => {
    try {
        const {
            destination,
            days,
            budget,
            interest,
            travelers,
            travelType,
            startingCity
        } = req.body;

        if (!destination || !days || !budget || !interest) {
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });
        }

        const aiResponse = await generateAITravelPlan({
            destination,
            days,
            budget,
            interest,
            travelers,
            travelType,
            startingCity
        });

        return res.status(200).json({
            success: true,
            message: "Travel plan generated successfully",
            data: aiResponse
        });

    } catch (error) {
        console.error("Controller Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};