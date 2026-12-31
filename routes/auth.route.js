import express from 'express';
import { loginController, registrationController } from '../controllers/auth.controller.js';

const router=express.Router();

// routes
router.post('/register',registrationController)
router.post('/login',loginController)



export default router;