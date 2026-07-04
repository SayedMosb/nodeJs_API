// const http = require('http');
// const fs = require('fs');

// const server = http.createServer((request, response) => {
//     console.log(request.url);

//     const homePage = fs.readFileSync('./index.html');
//     const homePagecss = fs.readFileSync('./index.css');

//     if (request.url == '/') {
//         response.write(homePage);
//     } else if (request.url === '/about') {
//         response.write(homePagecss);
//     }

//     response.end();
// });

// server.listen(5002, () => {
//     console.log('listen on port 5002');
//});

// const os =require('fs');
// os.readFileSync('file.txt','utf-8',(error,data)=>{
//     if(error){;
//         console.log('error to opening file');
//     }else{
//         console.log("constent file : ",data)
//     }
    
// // });

// // console.log('------------------------------------------------');

// // const files =require('./test2');
// // console.log(files.add(10,20));
// ///////////////////////////////////////////////////////
// // const inquirer = require('inquirer');
// // const { Command } = require('commander');

// // const program = new Command();
// // program
// //   .name('codezone-course-messenger')
// //   .description('CLI to make courses')
// //   .version('10.1.20');

// //   program
// //   .command('add <title>')
// //   .action(async (title) => {
// //      const answer = await inquirer.prompt([
// //       {
// //         type: 'input',
// //         name: 'programing',
// //         message: 'What is your favorite language?'
// //       }
// //     ]);
// // console.log("course title: ",title);
// // console.log("fouvorite language: ",answer.programing)
// //   });
// // program.parse(process.argv);
// /////////////////////////////////////////////////////////////////////

// // const https = require('node:http');
// // const { json } = require('node:stream/consumers');

// // const server =https.createServer((request,response)=>{
// //   console.log('url ',request.url);
// //   if(request.url ==='/'){
// //     response.write(JSON.stringify({
// //       id:"123",
// //       name:"sayed"
// //     }));
// //     response.end();
// //   }else{
// //     response.write("page not found");
// //     response.end();
// //   }

// // })

// // server.listen(3001,()=>{
// //   console.log('listing on port 3001');
// // });
// /////////////////////////////////////////////////////////////////////////////////////
// // const fss = require('node:fs');
// // fss.readFileSync('/test.txt','utf-8',(error,data)=>{
// //   if(error){
// //     console.log('error file reading');
// //   }else{
// //     console.log('file content => ',data);
// //   }
// // })
// // const express = require('express');
// // const app = express();
// // const course =[
// //   {
// //     id:1,
// //     title:"java language",
// //     price:1000
// //   },
// //   {
// //     id:2,
// //     title:"react programing",
// //     prices:200
// //   }
// // ]
// // app.get('/api/course',(req,res)=>{
// //   res.json(course);
// // })

// // app.listen(3000, () => {
// //   console.log('Server running on http://localhost:3000');
// // });
// // console.log('first')
// // const fss = require('node:fs');
// // fss.appendFile('./text.txt',JSON.stringify([{id:"123"}]),'utf-8',(error)=>{
// //   if(error){
// //     console.log('error file open');
// //   }
// // });


// const fs = require('node:fs');
// const path = require('node:path');

// const readStream = fs.createReadStream(path.join(__dirname, 'text.txt'),'utf-8');

// const writeStream = fs.createWriteStream(path.join(__dirname, 'stream.txt'),'utf-8');

// readStream.on('data', (chunk) => {
//   writeStream.write('\n== checked ==\n');
//   writeStream.write(chunk);
// });

// readStream.on('end', () => {
//   console.log('Finished reading');
//   writeStream.end();
// });

// readStream.on('error', (err) => {
//   console.log('Read error:', err.message);
// });

// const { Command } = require('commander');
//  const program = new Command();
//  program
// .name('code-zone manager')
// .description('cli to make courses')
// .version('10.0.0')
// .arguments('<title>',"add new corses")
// .option('--price <price>',"add course price")
// .action((title,option)=>{
// console.log("corse title ",title)
// console.log('corse price ',option.price)
// })
//  program.parse(process.argv);


// const http = require('node:http')
// const server =http.createServer((request,response)=>{
//   console.log("requset ",request.url);
//   if(request.url == '/home'){
//     response.end('home page ya tenah');
//   }else if (request.url =='/tenah'){
//     response.end("tenh ebn tenh bardak");
//   }else{
//     response.statusCode =404;
//     response.end('not found !')
//   }
  
// })
// server.listen(3000,()=>{
//   console.log("server started on port 3000")
// })

// const express = require('express');
// const app = express();

// app.use(express.json());

// const courses = [
//   {
//     id: "1",
//     name: "sayed mosbah",
//   },
//   {
//     id: "2",
//     name: "ahmed ali",
//   },
// ];

// // get all courses
// app.get('/api', (req, res) => {
//   res.json(courses);
// });

// // get course by id
// app.get('/api/courses/:courseID', (req, res) => {
//   const courseID = req.params.courseID;

//   const course = courses.find(course => course.id == courseID);

//   if (!course) {
//     return res.status(404).json({ msg: "course not found" });
//   }

//   res.json(course);
// });

// app.get('/api/courses/', (req, res) =>{
//   if(!req.body.title){
//     return res.status(400).json({error:'title not provided'})
//   }
//    if(!req.body.price){
//     return res.status(400).json({error:'title not provided'})
//   }
//   courses.push({id:courses.length +1 ,...req.body});
//   res.status(201).json(courses);
// })
// app.listen(4000, () => {
//   console.log('listen on port 4000');
// });

///   "mongodb+srv://sayed_moo:sayed2004@code-zone.bg59ozq.mongodb.net/"


// const express = require('express');
// const app = express();

// const mongoose = require('mongoose');

// const url = "mongodb+srv://sayed_moo:sayed2004@code-zone.bg59ozq.mongodb.net/code-zone";

// mongoose.connect(url)
//   .then(() => {
//     console.log('mongodb server connected');
//   })
//   .catch(err => {
//     console.error('mongodb connection error:', err);
//   });

// app.use(express.json());

// // ✅ استيراد الراوتر الصح
// const coursesRouter = require('./routes/courses.route');
// app.use('/api/courses', coursesRouter);


// app.listen(3000, () => {
//   console.log("Server running on port 3000");
// });



const express = require('express');
const { validationResult } = require('express-validator');
const app = express();

app.use(express.json());

const course = [
  {
    id: "1",
    name: "sayed mosbah",
  },
  {
    id: "2",
    name: "ahmed ali",
  },
];

// get all courses
const getAllcourse = async(req,resp)=>{
  const courses =await course.find();
  res.json(courses);


}

// get course by id
const getCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId);
    if (!course) {
      return res.status(404).json({ msg: "course not found" });
    }
    res.json(course);
  } catch (error) {
    res.status(400).json({ msg: "invalid id" });
  }
}
const addCourse = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json(errors.array());
  }

  const newCourse = new Course(req.body);
  await newCourse.save();

  res.status(201).json(newCourse);
};
const updateCourse =(req,res)=>{
  const courseId =req.params.courseId;
  course.findByIdAndUpdate(courseId,{$set:{...req.body}})
  if(!course){
    return res.status(404).json({msg:"course not found"});
  }
  course ={...course,...req.body};
  res.status(200).json(course);
}
app.post('/api/courses/', (req, res) =>{
if (!req.body.title) {
  return res.status(400).json({ error: 'title not provided' });
}

if (!req.body.price) {
  return res.status(400).json({ error: 'price not provided' });
}

  courses.push({id:courses.length +1 ,...req.body});
  res.status(201).json(courses);
})
app.listen(4000, () => {
  console.log('listen on port 4000');
});