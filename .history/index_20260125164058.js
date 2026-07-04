const { MongoClient } = require("mongodb");

const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

async function test() {
  await client.connect();
  console.log("MongoDB Connected ✅");
  await client.close();
}

test();
