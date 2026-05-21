const express = require('express');
const requestLogger = require('./middleware/logger');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());   
app.use(requestLogger);    

app.use('/students', studentRoutes);

app.get('/', (req, res) => {
  res.send('Student Management System REST API is running.');
});

app.listen(PORT, () => {
  console.log(`Server is listening directly on http://localhost:${PORT}`);
});