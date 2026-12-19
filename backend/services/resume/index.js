import express from "express"
import dotenv from "dotenv"
import dns from "node:dns"
import { connectDB } from "./config/db.js"
import resumeRouter from "./routes/resume.route.js"

dotenv.config()

const dnsServers = process.env.MONGODB_DNS_SERVERS
    ?.split(",")
    .map((server) => server.trim())
    .filter(Boolean)

if (dnsServers?.length) {
    dns.setServers(dnsServers)
}

const app = express()

app.use(express.json())


const PORT = process.env.PORT || 6002

app.get("/" , (req,res)=>{
    res.send("Hello from Resume-service")
})

app.use("/",resumeRouter)



app.listen(PORT , ()=>{
    console.log(`Resume-service Started on ${PORT}`)
    connectDB()
})