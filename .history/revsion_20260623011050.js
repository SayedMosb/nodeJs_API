
const fs =require('node:fs');

const filecontent =fs.readFileSync('./stream.txt','utf-8');
print(filecontent);