import express from 'express';
import { registrationController } from '../controllers/auth.controller.js';

const router=express.Router();

// routes
router.post('/register',registrationController)




export default router;