import Account from "../types/Account.js";
import AccountInput from "../types/AccountInput.js";
import AccountsService from "../../services/accounts.service.js";
import { GraphQLBoolean, GraphQLInt } from "graphql";

const accountMutation  = {

    createAccount: {
        type: Account,
        args: {
            account:{
                name: "account",
                type: AccountInput
            }
        },
        resolve: (_, args) => {
            return AccountsService.createAccount(args.account)
        }

    },

    deleteAccount: {
        type: GraphQLBoolean,
        args: {
            id:{
                name: "id",
                type: GraphQLInt
            }
        },
        resolve: (_, args) => AccountsService.deleteAccount(args.id)

    },

    updateAccount: {
        type: Account,
        args: {
            account:{
                name: "account",
                type: AccountInput
            }
        },
        resolve: (_, args) => {
            return AccountsService.updatedAccount(args.account)}
    }

}

export default accountMutation;