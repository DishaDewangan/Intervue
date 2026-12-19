import express from "express"
import dotenv from "dotenv"
import dns from "node:dns"
import { connectDB } from "./configs/db.js"
import billingRouter from "./routes/billing.route.js"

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

const PORT = process.env.PORT || 6005

app.get("/",(req,res)=>{
    res.send("Hello from Billing-service")
})

app.use("/",billingRouter)

app.listen(PORT , ()=>{
    console.log(`Billing-service Started on ${PORT}`)
    connectDB()
    
})