import {json, Router} from 'express';
import { create } from './author.service.js';
const router = Router()

router.post('/authors',async(req,res)=>{
    let{name,nationalty} = req.body
    let author = await create(name,nationalty)
    if(author){
        res.status(201).json({message:"created",Author:author})
    }else{
        res.status(400).json({message:"failed"})
    }
})





export default router;