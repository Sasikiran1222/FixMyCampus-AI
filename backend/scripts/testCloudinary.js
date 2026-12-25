const cloudinary = require("../config/cloudinary");

const testCloudinary = async () => {
    try {
        const result = await cloudinary.api.ping();

        console.log("Cloudinary Connected Successfully");
        console.log(result);

    } catch (error) {
        console.error("Cloudinary Error:", error.message);
    }
};

testCloudinary();