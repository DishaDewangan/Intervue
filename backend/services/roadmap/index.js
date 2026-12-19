import express from "express"
import dotenv from "dotenv"
import dns from "node:dns"
import { connectDB } from "./configs/db.js"
import roadmapRouter from "./routes/roadmap.route.js"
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

const PORT = process.env.PORT || 6004

app.use("/",roadmapRouter)

app.listen(PORT , ()=>{
    console.log(`Roadmap-service Started on ${PORT}`)
    connectDB()
    
})