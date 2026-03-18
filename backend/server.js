

const express = require('express');
const app = express();
const cors = require('cors');

require("./config/db");
const MenuItem = require('./models/MenuItem');
const menuRouter = require('./routes/menuRouter');

const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/menu', menuRouter);


app.get("/", (request, response) => {
    response.status(200).json({message: "Welcome! This API has the following endpoints...",
        endpoints: {
            GET: "/menu",
            POST: "/menu",
            PUT: "/menu/:id",
            DELETE: "/menu/:id"
        }
    });
});

app.get("/test", (req, res) => {
    res.json({ message: "Test route works!" });
  });

app.use((request, response) => {
  response.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
    console.log(`Updated Server running on ${PORT}`);
});