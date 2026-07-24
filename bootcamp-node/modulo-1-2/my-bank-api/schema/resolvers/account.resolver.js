import {
    promises as fs
} from "fs"

import AccountRepository from "../../repositories/account.repository.js";

async function createAccount(account) {

    return AccountRepository.insertAccount(account);
}

async function getAccounts() {
    return  AccountRepository.getAccounts();
}

async function getAccount(id) {
    return AccountRepository.getAccount(id);
}


async function deleteAccount(id) {
    AccountRepository.deleteAccount(id);
}

async function updatedAccount(account) {
    return AccountRepository.updatedAccount(account);
}
export default {
    createAccount,
    getAccounts,
    getAccount,
    deleteAccount,
    updatedAccount
}