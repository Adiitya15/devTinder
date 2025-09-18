const express = require('express')

const app = express() //this is an instance of express js application, its creating a new server 

app.use((req,res)=>{res.send("Hello from the server")}) //request handler, will send the respond

app.listen(3000, ()=>{ //listening server
    console.log("Server is successfully listening on port 3000")
})