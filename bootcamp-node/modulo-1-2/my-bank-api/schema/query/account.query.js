import { GraphQLInt, GraphQLList } from "graphql"; 
import Account from "../types/Account.js";
import AccountService from "../../services/accounts.service.js";

const accountQueries = {
    getAcccounts: {
        type: new GraphQLList(Account),
        resolve: ()=> AccountService.getAccounts()
    },

    getAcccount: {
        type: Account,
        args: {
            id: {
                name: "id",
                type: GraphQLInt
            }
        },
        resolve: (_, args) => AccountService.getAccount(args.id)
    }

};

export default accountQueries;