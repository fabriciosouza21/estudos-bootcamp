import {
    GraphQLSchema,
    GraphQLObjectType
} from "graphql";

import AccountQuery from "./query/account.query.js"
import AccountMutation from "./mutations/account.mutation.js";

const schema = new GraphQLSchema({
    types: null,
    query: new GraphQLObjectType({
        name: "RootQueryType",
        fields: {
            ...AccountQuery
        }
    }),
    mutation: new GraphQLObjectType({
        name: "RootMutation",
        fields: {
            ...AccountMutation
        }
    })

});

export default schema;
