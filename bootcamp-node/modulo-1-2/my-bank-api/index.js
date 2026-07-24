import express from "express";
import accountsRouter from "./routers/account.routes.js"
import winston from "winston";
import {
    promises as fs
} from "fs"
import cors from "cors";
import {
    buildSchema
} from "graphql";
import {
    graphqlHTTP
} from "express-graphql";

import AccountsService from "./services/accounts.service.js";
import Schema from "./schema/index.js"
import basicAuth from "express-basic-auth"

const {
    printf,
    combine,
    label,
    timestamp
} = winston.format;

const myformat = printf(({
    level,
    message,
    label,
    timestamp
}) => {
    return `${timestamp} [${label}] ${level}: ${message}`
});

global.logger = winston.createLogger({
    level: "silly",
    transports: [
        new(winston.transports.Console)(),
        new(winston.transports.File)({
            filename: "my-bank-api.log"
        })
    ],
    format: combine(
        label({
            label: "my-bank-api"
        }),
        timestamp(),
        myformat
    )
});

// const schema = buildSchema(`
//     type Account {
//         id: Int
//         name: String
//         balance: Float 
//     }
//     input AccountInput {
//         id: Int
//         name: String
//         balance: Float
//     }
//     type Query {
//         getAccounts: [Account]
//         getAccount(id: Int): Account
//     } 
//     type Mutation {
//         createAccount(account: AccountInput): Account
//         deleteAccount(id: Int) : Boolean
//         updateAccount(account: AccountInput): Account
//     }
// `);

//resolvers
// const root = {
//     getAccounts: () => AccountsService.getAccounts(),
//     getAccount(args){
//         return AccountsService.getAccount(args.id);
//     },
//     createAccount({account}){
//         return AccountsService.createAccount(account)
//     },
//     deleteAccount(args){
//         AccountsService.deleteAccount(args.id);
//     },
//     updateAccount({account}){
//         return AccountsService.updatedAccount(account);
//     }


// }

const app = express();
app.use(basicAuth({
    authorizer: (username, password)=>{
        const userMatches = basicAuth.safeCompare(username, "admin");
        const passwordMatches = basicAuth.safeCompare(password, "admin")
        return userMatches && passwordMatches
    }
}));
app.use(express.json());
app.use(express.static("public"))
// app.use(cors())
app.use("/account", cors(), accountsRouter);

app.use("/graphql", graphqlHTTP({
    schema: Schema,
    graphiql: true 
}));

app.listen(8080, async () => {

    try {
        await fs.readFile("accounts.json")
        logger.info("api started")
    } catch (error) {
        const initialJson = {
            nextId: 1,
            accounts: []
        }
        fs.writeFile("accounts.json", JSON.stringify(initialJson)).then(() => {
            logger.info("api started and file created!")
        }).catch(error => {
            logger.error(error)
        });
    }



});