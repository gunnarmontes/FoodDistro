require('dotenv').config()

const express = require("express")
const stockRoutes = require('./routes/stock')
const app = express()

//middleware

app.use(express.json())

app.use((req, res, next) => {

    console.log(req.path, req.method);
    next()

})

app.use("/api/stock", stockRoutes)

app.listen(process.env.PORT, () => {
    console.log("Server is listen on port 3000!");
})

