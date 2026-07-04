const { MongoClient } = require('mongodb');

const uri = "mongodb+srv://SayedMosbah:sayed2004@cluster0.al7bup6.mongodb.net/?retryWrites=true&w=majority";
const client = new MongoClient(uri);

async function run() {
    try {
        await client.connect();
        console.log("Connected successfully to server");
    } catch (err) {
        console.error("Connection error:", err);
    }
}

run();