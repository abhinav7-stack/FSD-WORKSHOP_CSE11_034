import express from "express";
import { createHandler } from "graphql-http/lib/use/express"; 
import { buildSchema } from "graphql";

const app = express();

const users = [
  { id: 1, name: "ABHINAV", email: "abhinav@example.com" },
    { id: 2, name: "RAHUL", email: "rahul@example.com" }
];

const schema = buildSchema(`
  type User {
    id:ID!
    name: String!
    email: String!
  }

  type Mutation {
    adduser(name: String!, email: String!): User
  }

  type Query {
    users: [User]
    user(id: ID!): User
  } 
`);


const rootValue = { // Define the resolver functions for the schema
  users: () => users,
  user: ({ id }) => users.find(user => user.id === parseInt(id)),   
  adduser: ({ name, email }) => {
     const id = users.length + 1;
    const newUser = { id, name, email };
    users.push(newUser);
    return newUser;
  }
};

app.all("/graphql",createHandler({ schema, rootValue })); //endpoint for GraphQL requests

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
