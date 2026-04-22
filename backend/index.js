const express = require('express');
const app = express();
const port = 8080;

app.use(express.urlencoded({extended: true}));

app.get("/register", (req, res)=>{
    let {user, password} = req.query;
    res.send(`get request for register ${user}`);
   

});

app.post('/register', (req, res)=>{
    let {user, password} = req.body;
    res.send(`post request for register ${user}`);
    
});

app.listen(port, ()=>{
    console.log(`server is running on port ${port}`);

});