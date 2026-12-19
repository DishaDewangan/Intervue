import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { connectDb } from "./configs/db.js";
import dns from 'dns'
import authRouter from "./routes/auth.route.js";
dotenv.config();

const dnsServers = process.env.MONGODB_DNS_SERVERS
    ?.split(",")
    .map((server) => server.trim())
    .filter(Boolean);

if (dnsServers?.length) {
    dns.setServers(dnsServers);
}

const app = express();

app.use(express.json());

app.use(cookieParser());

const PORT = process.env.PORT || 6001

app.use("/",authRouter);



app.listen(PORT,() => {
    console.log( `Auth Service Started on ${PORT}`);
    connectDb()
  }
);