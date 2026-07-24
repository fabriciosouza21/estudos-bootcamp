import express from "express";
import winston from "winston";

const app = express();
app.use(express.json());

const { printf, combine, label, timestamp } = winston.format;  

const myformat = printf(({level, message, label, timestamp})=>{
    return `${timestamp} [${label}] ${level}: ${message}`
});

const logger = winston.createLogger({
    level: "silly",
    transports: [
        new (winston.transports.Console)(),
        new (winston.transports.File)({filename : "my-log.log"})
    ],
    format: combine(
        label({label: "my-app"}),
        timestamp(),
        myformat
    )
})

logger.error("Erro");
logger.warn("Warn");
logger.info("Info");
logger.verbose("verbose");
logger.debug("debug");
logger.silly("silly");
logger.log("info", "Hello with parameter!")

app.listen(3000, ()=>{
    console.log("api started")
});