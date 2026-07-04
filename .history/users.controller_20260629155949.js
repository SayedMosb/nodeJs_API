const user =require('./user.model');
const httpStatusTest =require('./httpStatusTest');
const asyncWapper = require('./asyncWapper');
const appError = require('./appError');
const bcrypt = require('bcryptjs');
const JWT =require('jsonwebtoken');
const generateJWT =require('./generateJWT');
const getAllUsers = async (req, res) => {
  try {
    // const query=req.query;
    // console.log("query: ",query);
    // const limit =Number(query.limit) ||10;
    // const page =Number(query.page) || 1;
    // const skip =(page - 1)*limit;
    // const users = await user.find({}).limit(limit).skip(skip); 
const users = await user.find({}, { __v: 0, password: 0 });
    res.status(200).json({status:httpStatusTest.SUCCESS,data:{users}});

  } catch (err) {
    res.status(500).json({status: 'error say', message: err.message});
  }
};

const register = async (req, res, next) => {
  try {
    const { firstName, lastName, email, password } = req.body;

    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ status: 'fail', message: 'All fields are required' });
    }

    const hashpassword = await bcrypt.hash(password, 10);

    const newUser = await user.create({
      firstName,
      lastName,
      email,
      password: hashpassword
    });

    const token = await generateJWT({ email: newUser.email, id: newUser._id });
    newUser.token = token;
    await newUser.save();

    res.status(201).json({ status: 'success', data: { user: newUser } });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
};



const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        status: httpStatusTest.FAIL,
        message: "Email and password are required"
      });
    }

    const foundUser = await user.findOne({ email });

    if (!foundUser) {
      return res.status(404).json({
        status: httpStatusTest.FAIL,
        message: "Invalid email or password"
      });
    }

    const matchedPassword = await bcrypt.compare(
      password,
      foundUser.password
    );

    if (!matchedPassword) {
      return res.status(404).json({
        status: httpStatusTest.FAIL,
        message: "Invalid email or password"
      });
    }

    const token = generateJWT({
      email: foundUser.email,
      id: foundUser._id
    });

    res.status(200).json({
      status: httpStatusTest.SUCCESS,
      message: "Login successfully",
      data: { token }
    });

  } catch (err) {
    res.status(500).json({
      status: 'error',
      message: err.message
    });
  }
};
module.exports = {
  getAllUsers,
  register,
  login
};
