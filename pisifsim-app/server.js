const express = require('express');
const app = express();
const path = require('path');
app.use(express.static(path.join(__dirname, 'public')));
app.get('/', (req,res)=>res.redirect('/login.html'));
app.listen(3000, ()=>console.log('פסיפסים רץ על פורט 3000'));