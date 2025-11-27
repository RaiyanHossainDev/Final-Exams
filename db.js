const mongoose = require('mongoose');

const db = mongoose.connect("mongodb+srv://sales-counter:revil2011@cluster0.d4sulsu.mongodb.net/revil2011?appName=Cluster0")
.then(() => {
    console.log("DB connected");
})
.catch((err) => {
    console.log("DB connection error: ", err);
});

module.exports = db;