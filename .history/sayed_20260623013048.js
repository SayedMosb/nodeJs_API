
const fs =require('node:fs');

const filecontent =fs.readFileSync('./stream.js','utf-8');
console.log(filecontent);