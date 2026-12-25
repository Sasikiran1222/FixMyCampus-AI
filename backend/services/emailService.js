const resend = require("../config/resend");

const sendEmail = async (to, subject, message) => {
    try {
        const recipient =
            process.env.EMAIL_TEST_MODE === "true"
                ? process.env.EMAIL_TEST_TO
                : to;

        const { data, error } = await resend.emails.send({
            from: process.env.EMAIL_FROM,
            to: recipient,
            subject: subject,
            text: message
        });

        if (error) {
            console.error("Email Error:", error.message);
            return false;
        }

        console.log("Email sent successfully:", data.id);

        return true;

    } catch (error) {
        console.error("Email failed:", error.message);
        return false;
    }
};

module.exports = sendEmail;