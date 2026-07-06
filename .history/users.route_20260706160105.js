const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const verifyToken = require('./verifyToken');
const usersController = require('./users.controller');
const allowTo =require('./allowedTo');
const { USERROLES } = require('./User_roles');
// ================= Multer Configuration =================

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    console.log(file);
    cb(null, path.join(__dirname, 'uploads'));
  },

  filename: function (req, file, cb) {
    const uniqueName =
      Date.now() + path.extname(file.originalname);

    cb(null, uniqueName);
  }
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed'), false);
  }
};

const upload = multer({storage,fileFilter});

// ================= Routes =================

router.get('/',verifyToken,allowTo(USERROLES.USER, USERROLES.MANAGER),usersController.getAllUsers);
router.post('/register',upload.single('avatar'),usersController.register);

router.post('/login', usersController.login);

module.exports = router;