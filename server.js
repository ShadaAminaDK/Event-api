const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

//POST /api/events title,description,date,location,maxAttendees
app.post('/api/events', (req, res) => {
    const{title,description,date,location,maxAttendees} = req.body;
    const eventId = uuidv4();
    const currentAttendees = 0;
    const status = 'upcoming';
    const newEvent = {eventId,title,description,date,location,maxAttendees,currentAttendees,status};
    events.push(newEvent);
    res.json(newEvent);
});

app.get('/api/events', (req, res) => {
    res.json(events);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

app.get('/', (req, res) => {
    res.send('Event Hub');
})