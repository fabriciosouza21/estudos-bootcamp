import express from "express";
import winston from "winston";
import {
    promises as fs,
} from "fs"

import AccountController from "../controllers/accounts.controller.js"
 
global.fileName = "accounts.json";

const { printf, combine, label, timestamp } = winston.format;  

const myformat = printf(({level, message, label, timestamp})=>{
    return `${timestamp} [${label}] ${level}: ${message}`
});

global.logger = winston.createLogger({
    level: "silly",
    transports: [
        new (winston.transports.Console)(),
        new (winston.transports.File)({filename: "my-bank-api.log"})
    ],
    format: combine(
        label({label: "my-bank-api"}),
        timestamp(),
        myformat
    )
});

const router = express.Router();


router.post("/", AccountController.createAccount)

router.get("/", AccountController.getAccounts)

router.get("/:id", AccountController.getAccount);

router.delete("/:id", AccountController.deleteAccount);

router.put("/:id", AccountController.updateAccount);

router.use((err, req, res, next)=>{
    logger.error(`${req.method} ${req.baseUrl} ${err.message}`)
    res.status(400).send({
        error: err.message
    });
});
export default router;