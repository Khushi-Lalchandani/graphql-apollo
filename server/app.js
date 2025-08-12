const express = require("express")
const app = express()
const { graphqlHTTP } = require("express-graphql")
const schema = require("./schema/schema.js")
const cors = require("cors")
app.use(cors())

app.listen("4000", () => {
  console.log("running on 4000")
})

app.use(
  "/graphql",
  graphqlHTTP({
    schema: schema,
    graphiql: true,
  })
)
