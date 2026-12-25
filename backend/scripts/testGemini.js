const ai = require("../config/gemini");

const testGemini = async () => {
    try {
        const response = await ai.interactions.create({
            model: "gemini-helium",
            input: "Say Hello FixMyCampus AI in one sentence."
        });

        console.log("Gemini AI Connected Successfully");
        console.log(response.output_text);

    } catch (error) {
        console.error("Gemini Error:", error.message);
    }
};

testGemini();