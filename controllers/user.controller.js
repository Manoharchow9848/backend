import bcrypt from 'bcryptjs'
import User from '../models/user.model.js'
import jwt from 'jsonwebtoken'

export const generateToken = (userId) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });
  return token;
};
export const signup = async(req,res)=>{

    const{name,email,password} = req.body;
     if (!name || !email || !password) {
        return res
            .status(400)
            .json({ message: "Name, email, and password are required." });
        }
    try {
         const existingUser = await User.findOne({email});
         if(existingUser){
            return res.status(400).json({ message: "Email already in use." });
         } 

         const hashedpassword = await bcrypt.hash(password,10);
         const newUser = new User({
            name,
            email,
            password:hashedpassword
         }) 
         await newUser.save();

          res.status(201).json({
        message: "User registered successfully",
        });
    } catch (error) {
        res.status(500).json({ message: "Server error during registration." });
    }
}
export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res
      .status(400)
      .json({ message: "Email and password are required." });
  }

  try {
    const userExist = await User.findOne({ email });
    if (!userExist) {
      return res.status(400).json({ message: "Email does not exist." });
    }

    const isPasswordValid = await bcrypt.compare(password, userExist.password);
   
    
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const { password: pwd, ...safeUser } = userExist.toJSON();
    const token = generateToken(userExist._id);

    res.status(200).json({
      message: "Login successful",
      token,
      user: safeUser,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error during login." });
  }
};

export const checkAuth = async (req, res) => {
  try {
    res.status(200).json(req.user);
  } catch (error) {
    console.log("Error in checkAuth controller", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
export const googleLogin = async(req,res)=>{
    const {name,email} = req.body;
    try {
        const userExist = await User.findOne({email});
        if(!userExist){
             const generatedPassword =
        Math.random().toString(36).slice(-8) +
        Math.random().toString(36).slice(-8);
      const hashedPassword = await bcrypt.hash(generatedPassword, 10);
      const newUser = new User({
        name,
        email,
        password:hashedPassword
      })
      await newUser.save();
      const token = generateToken(newUser._id);
      const { password: pwd, ...safeUser } = newUser.toJSON();
      res.status(200).json({
        message: "Signup successful",
        token,
        user: safeUser,
        });
        } else{
            const token =  generateToken(userExist._id)
            const { password: pwd, ...safeUser } = userExist.toJSON();
         res.status(200).json({
        message: "Login successful",
        token,
        user: safeUser,
        });
        } 
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}
