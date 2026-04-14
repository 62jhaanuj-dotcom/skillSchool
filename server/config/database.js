const mongoose = require("mongoose");
require("dotenv").config();

exports.connect = () => {
  mongoose
    .connect(process.env.MONGODB_URL)
    .then(() => console.log("DB Connected Successfully"))
    .catch((error) => {
      console.error("DB Connection Failed:", error);
      process.exit(1);
    });
    
};

/*
“In newer Mongoose versions, connection options like useNewUrlParser 
are deprecated because modern drivers use them by default.”
useNewUrlParser 
useUnifiedTopology
*/
