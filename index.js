const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const morgan = require('morgan');
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.set('port', port);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});