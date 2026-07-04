const { MongoClient } = require("mongodb");

const url = "";
const client = new MongoClient(url);mongodb+srv://SayedMosbah:sayed2004@cluster0.al7bup6.mongodb.net/

async function test() {
  await client.connect();
  console.log("MongoDB Connected ✅");
  await client.close();
}

test();
