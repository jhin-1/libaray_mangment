import {Router} from 'express';
import { create, insert } from './logs.service.js';
const router = Router()

router.post('/logs/capped',async(req,res)=>{
    let{log} = req.body
    let logs = await create(log)
    if(logs){
        res.status(201).json({message:"created",log:logs})
    }else{
        res.status(400).json({message:"failed"})
    }
})
router.post('/logs',async(req,res)=>{
    let{book,action} = req.body
    let logs = await insert(book,action)
    if(logs){
        res.status(201).json({message:"created",log:logs})
    }else{
        res.status(400).json({message:"failed"})
    }
})




export default router;