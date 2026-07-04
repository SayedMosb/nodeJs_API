const { MongoClient } = require('mongodb');

const uri = "mongodb+srv://sayed_moo:sayed2004@code-zone.bg59ozq.mongodb.net/";
const client = new MongoClient(uri);

async function run() {
    try {
        await client.connect();
        console.log("Connected successfully to server");
        const db =client.db('code-zone')
        const collection = db.collection("ay7aga");
       await collection.insertOne({
      name: "Sayed",
      age: 21,
      track: "Node.js"
    });
      const data =await collection.find({}).toArray();
      console.log("data",data);
  } catch (err) {
    console.error("Connection error:", err);
  } finally {
    await client.close();
  }
}


run();