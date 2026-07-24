import {
    promises as fs
} from "fs"

import AccountService from "../services/accounts.service.js"

async function createAccount(req, res, next) {
    try {
        let account = req.body;
        if (!account.name || account === null) {
            throw new Error("name e balance são obrigatórios")
        }
        account = await AccountService.createAccount(account);
        res.status(201).send(account);
    } catch (error) {
        next(error);
    }
}

async function getAccounts(req, res, next) {
    try {        
        res.send(await AccountService.getAccounts());
    } catch (error) {
        next(error);
    }
}

async function getAccount(req, res, next) {
    try {
        res.send(await AccountService.getAccount(req.params.id));
    } catch (error) {
        next(error);
    }
}

async function deleteAccount(req, res, next) {
    try {
        await AccountService.deleteAccount(req.params.id);
        res.end();
    } catch (error) {
        next(error);
    }
}
async function updateAccount(req, res, next) {
    const account = req.body;
    if (!account.name || account === null) {
        throw new Error("name e balance são obrigatórios")
    }
    try {
        res.send(await AccountService.updatedAccount(account));
    } catch (error) {
        next(error);
    }
}

export default {
    createAccount,
    getAccounts,
    getAccount,
    deleteAccount,
    updateAccount
}