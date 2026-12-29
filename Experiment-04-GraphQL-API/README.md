# Experiment 4: Building a Basic GraphQL API

## Aim
To build and test a basic GraphQL API using Node.js, Express, and GraphQL.

## Steps to Run
1. Initialize the Node.js project.
2. Install express, express-graphql, and graphql.
3. Define a GraphQL schema with Query and Student types.
4. Create sample student data.
5. Define resolver functions.
6. Configure the /graphql endpoint.
7. Start the server using node server.js.
8. Test queries using the GraphiQL interface.

## Test Queries
### Query 1
{
  hello
}

### Query 2
{
  student(id: 1) {
    id
    name
    branch
  }
}

## Result
Successfully created and tested a GraphQL API using GraphiQL.