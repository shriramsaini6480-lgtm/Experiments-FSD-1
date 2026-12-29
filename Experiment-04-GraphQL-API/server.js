const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();

// GraphQL schema
const schema = buildSchema(`
    type Query {
        hello: String
        student(id: Int!): Student
    }

    type Student {
        id: Int
        name: String
        branch: String
    }
`);

// Sample data
const students = [
    { id: 1, name: 'Rahul', branch: 'ECE' },
    { id: 2, name: 'Aman', branch: 'CSE' }
];

// Root resolver
const root = {
    hello: () => 'Hello from GraphQL API!',
    student: ({ id }) => students.find(student => student.id === id)
};

// GraphQL endpoint
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

app.listen(4000, () => {
    console.log('GraphQL server running at http://localhost:4000/graphql');
});