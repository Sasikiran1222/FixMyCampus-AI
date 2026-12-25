const resend = require("../config/resend");

const testEmail = async () => {
    try {
        const { data, error } = await resend.emails.send({
            from: process.env.EMAIL_FROM,
            to: "sasikiran221205@gmail.com",
            subject: "FixMyCampus AI - Test Email",
            html: `
                <h2>Welcome to FixMyCampus AI</h2>
                <p>Email notification service is working.</p>
            `
        });

        if (error) {
            console.error("Email Error:", error.message);
            return;
        }

        console.log("Email Sent Successfully");
        console.log(data);

    } catch (error) {
        console.error(error.message);
    }
};

testEmail();