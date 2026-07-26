const User = require("../model/User")
const bcrypt = require('bcryptjs');
const jwt=  require('jsonwebtoken');
const sendEmail = require("../utils/sendEmail");


const generateToken =(id)=>{
    return jwt.sign ({id}, process.env.JWT_SECRET, {expiresIn: '30d'});

};
// register a new user

const registerUser = async(req, res)=>{
    const {name, email, password} = req.body;
    try{
        const existingUser = await User.findOne({email});
        if (existingUser){
            return res.status(400).json({message: 'user already exists'})
        }
        // TODOS: has password
        // todos: impplement jwt
        // todos: otp sending
        // todos: welcome mail

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({name, email, password: hashedPassword});
        if(user){
            const otp = Math.floor(10000 + Math.random() * 900000).toString();

            const message = `
            welocome to ShopNest ,${name}!
            Your Otp for ShopNest is, ${otp}`

            await sendEmail(email, "Welcome to shopnest - your otp for Registration", message);
            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id)
            });
        }else{
            res.status(400).json({message: "invalid user data"})
        }
    }catch(error){
        res.status(500).json({message: 'server error'})
    }
}


// login user
const loginUser = async (req,res)=>{
    const {email, password} = req.body;
    try{
        const user = await User.findOne({email});
        if(user && (await bcrypt.compare(password, user.password))){
            res.json({
                _id: user._id,
                name: user.name,
                role: user.role,
                token: generateToken(user._id)
            });
        }else{
            res.status(400).json({message: 'invalid email or passowrd'});
        }
    }catch(error){
        res.status(500).json({message:'server error'})
    }
};


const getUsers = async (req,res)=>{
    try{
        const users = await User.find({}).select('-password');
        res.json(users);
    }catch(error){
        res.status(500).json({message: 'server error'})
    }
};

module.exports = {
    registerUser,
    loginUser,
    getUsers
}