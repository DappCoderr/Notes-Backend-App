import express from "express";
import apiRouter from "./routers/apiRouter.js"

const app = express()
const PORT = 5555;

app.use(express.json());
app.use('/api', apiRouter)

app.listen(PORT, ()=>{
    console.log(`Server is liestening on PORT: ${PORT}`)
})