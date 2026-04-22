const allowedOrigins = require("./allowedOrigins")

const corsOptions = {
    options: {
        origin: (origin, callback) => {
            if (allowedOrigins.includes(origin) || !origin) {
                callback(null, true);
            } else {
                callback(new Error("Not allowed by CORS"));
            }
        }
    },
    credentials: true,
    optionStatusCode: 200
}

module.exports = corsOptions;