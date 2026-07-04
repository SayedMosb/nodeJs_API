const express =require('express');
const router =express.Router();
const usersController =require('./users.controller');
const verifyToken =require('./verifyToken');
//get all users
// register
//login
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, '/tmp/my-uploads')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' + uniqueSuffix)
  }
})

const upload = multer({ storage: storage })

router.route('/')
             .get(usersController. getAllUsers)
             
router.route('/register')
                 .post(upload.single('avatar'),usersController.register)
router.route('/login')
                 .post(usersController.login)
module.exports =router;