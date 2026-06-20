require('dotenv').config();

const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT;

app.use(express.json());

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.post('/user', (req, res) => {
    const { name, email } = req.body;
        if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
    }
    res.send(`Hello ${req.body.name}`);
});

app.get('/user/:id', (req, res) => {
    const id = req.params.id;
    console.log(id);
    res.send(`User ${id} profile`);
})



app.listen(PORT, () => {
    console.log(`Example app listening on port: ${PORT}`);
});