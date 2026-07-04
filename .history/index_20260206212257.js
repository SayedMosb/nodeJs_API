// const { MongoClient } = require('mongodb');

// const uri = "mongodb+srv://sayed_moo:sayed2004@code-zone.bg59ozq.mongodb.net/";

// const client = new MongoClient(uri);

// async function run() {
// try {
//   await client.connect();
//   console.log("Connected successfully to server");
//   const dbn =client.db('courses')
//   const collection = dbn.collection("ay7aga");
//   await collection.insertOne({
//     title:"new course",
//     price:5000
//   });
//   const data =await collection.find({}).toArray();
//   console.log("data",data);
// } catch (err) {
//     console.error("Connection error:", err);
//   } finally {

//     await client.close();

//   }
// }


// run();

