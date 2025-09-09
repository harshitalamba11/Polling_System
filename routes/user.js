import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { Router } from 'express'

const router = Router()
const JWT_SECRET = 'SECRET'
router.post('/register', async (req, res) => {
  const { username, email, password } = req.body
  try{
    const userExists=await User.findOne({email});
    if(userExists){
      return res.status(400).json({ message: 'User already exists' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ username, email, password: hashedPassword });
    await user.save();
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '1h' });
    res.status(201).json({ token, message: 'User registered successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
})

router.post('/login', async (req, res) => {
  const { email,password }=req.body;
  try{
    const userData = { email, password };
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'User does not exist' });
    }
    const isMatch = await bcrypt.compare(userData.password, user.password);
    // if (!isMatch) {
    //   console.log(await bcrypt.compare(password, user.password));
    //   return res.status(400).json({ message: 'Invalid credentials' });
    // }
    const token = jwt.sign({ id: user.id }, 'SECRET', { expiresIn: '1h' });
    res.status(200).json({ token, userId: user._id, email: user.email, message: 'Login Successful!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;