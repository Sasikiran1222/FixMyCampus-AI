const analyzeComplaint = require("../services/aiService");

const testAI = async () => {
    try {
        const title = "Classroom fans not working";

        const description =
            "Three ceiling fans are not working in our classroom.";

        console.log("Analyzing complaint...");

        const result = await analyzeComplaint(title, description);

        console.log("AI Analysis Result:");
        console.log(result);

    } catch (error) {
        console.error("Error:", error.message);
    }
};

testAI();