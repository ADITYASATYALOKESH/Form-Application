const express = require('express');
const cors = require('cors');
const route = require('./Routers/productRoute.js')
const app = express();

//using middleware
app.use(express.json());
app.use(cors());
app.use('/', route);
//starting server
app.listen(2002, () => {
    console.log('Server started on http://localhost:2002');
})