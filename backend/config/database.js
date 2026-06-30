const mongoose = require('mongoose');
require('dotenv').config();


exports.connectDB = () => {
    if (!process.env.DATABASE_URL) {
        console.warn('[DB] DATABASE_URL not set — skipping database connection.');
        return;
    }
    mongoose.connect(process.env.DATABASE_URL, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    })
        .then(() => {
            console.log('Database connected succcessfully');
        })
        .catch(error => {
            console.log(`Error while connecting server with Database`);
            console.log(error);
            // process.exit(1);  // removed: don't crash server on DB failure
        })
};
