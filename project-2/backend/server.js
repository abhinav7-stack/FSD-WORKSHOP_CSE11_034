import express from 'express';

import connecting from "./db.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const PORT = 3000;

app.use(express.json());

app.get('/api/employee/:Id', (req, res) => {
    res.send('Welcome to Employee managment system');
});

app.post('/api/employee', (req, res) => {
    res.send('Employee added successfully');
});

app.put('/api/employee/:Id', (req, res) => {
    res.send('this is put');
});

app.delete('/api/employee/:Id', (req, res) => {
    res.send('this is delete');
});

const startServer = async () => {
    await connecting();

    app.listen(PORT, () => {
        console.log('Server running on port 3000');
    });
};

startServer();