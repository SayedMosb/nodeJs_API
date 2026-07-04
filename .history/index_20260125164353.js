const { MongoClient } = require("mongodb");

const url = "mongodb+srv://SayedMosbah:sayed2004@cluster0.al7bup6.mongodb.net/";
const client = new MongoClient(url);

async function test() {
  await client.connect();
  console.log("MongoDB Connected ✅");
  await client.close();
}

test();
