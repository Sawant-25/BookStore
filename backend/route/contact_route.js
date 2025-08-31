import express from 'express';
import { submitContact } from '../controller/contact_controller.js';

const router=express.Router();
router.post("/contactus",submitContact);

export default router;