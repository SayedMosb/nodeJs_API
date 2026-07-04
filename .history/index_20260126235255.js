const { MongoClient } = require('mongodb');

const uri = "mongodb+srv://sayed_moo:sayed2004@code-zone.bg59ozq.mongodb.net/";
const client = new MongoClient(uri);

async function run() {
    try {
        await client.connect();
        console.log("Connected successfully to server");
        const db =client.db()
    } catch (err) {
        console.error("Connection error:", err);
    }
}

run();