import {
    promises as fs
} from "fs"

async function getAccounts() {
    const accounts = JSON.parse((await fs.readFile(global.fileName)));
    return accounts.accounts
}

async function insertAccount(account) {
    const accounts = JSON.parse((await fs.readFile(global.fileName)));
    account = {
        id: accounts.nextId,
        name: account.name,
        balance: account.balance
    }
    accounts.nextId++;
    accounts.accounts.push(account);

    await fs.writeFile(global.fileName, JSON.stringify(accounts, null, 2));
    return account;
}

async function getAccount(id) {
    const accounts = await getAccounts();
    const account = accounts.find(account => account.id === parseInt(id));
    if(account){
        return account;
    }
    throw new Error("registro não encontrado")
}

async function deleteAccount(id) {
    const data = JSON.parse(await fs.readFile(global.fileName));
    data.accounts = data.accounts.filter(account => account.id !== parseInt(id));
    await fs.writeFile(global.fileName, JSON.stringify(data, null, 2));
}

async function updatedAccount(account) {
    const data = JSON.parse(await fs.readFile(global.fileName));
    const index = data.accounts.findIndex(a => a.id === account.id);

    if (index === -1) {
        throw new Error("registro não encontrado")
    }

    data.accounts[index] = {
        id: account.id,
        name: account.name,
        balance: account.balance
    };
    await fs.writeFile(global.fileName, JSON.stringify(data, null, 2));
    return data.accounts[index];
}

export default {
    getAccounts,
    insertAccount,
    getAccount,
    deleteAccount,
    updatedAccount
}