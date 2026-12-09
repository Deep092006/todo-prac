import express from 'express'; //imported it cus we are using module instead of commonjs
const app = express(); // to store express in a variable
const port = 3000; // port varibale 

app.get('/test', (req, res) => {   //used get method to connect server 
    res.send('server running')
})



app.listen(port, () => { // port for server to run on
    console.log(`server is running on port ${port}`)
})

