//Antonio De la Merced
//03/16/2026

const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('DB Connected'))
  .catch((error) => console.log("oops!", error));