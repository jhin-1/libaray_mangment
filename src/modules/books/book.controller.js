import { Router} from 'express';
import { create ,add_index, insert,insertMany,update,find,find_all,find_year,find_genre} from './book.service.js';
const router = Router()

router.post('/books',async(req,res)=>{
    let{title} = req.body
    let book = await create(title)
    if(book){
        res.status(201).json({message:"created",Book:book})
    }else{
        res.status(400).json({message:"failed"})
    }
})

router.post('/books/index',async(req,res)=>{
    let {para} = req.body;
    let index = await add_index(para)
    if(index){
        res.status(201).json({message:"sucsess"})
    }else{
        res.status(400).json({message:"failed"})
    }
})

router.post('/books/insert',async(req,res)=>{
    let {title,author,year} = req.body
    let book = await insert({title,author,year})
    if(book){
        res.status(201).json({message:"created",Book:book})
    }else{
        res.status(400).json({message:"false"})
    }
})

router.post('/books/batch',async(req,res)=>{
    
    let book = await insertMany(req.body)
    if(book){
        res.status(201).json({message:"created",Book:book})
    }else{
        res.status(400).json({message:"false"})
    }
})

router.patch('/books/Future',async(req,res)=>{
    let{title,year} = req.body    
    let book_update = await update({title,year})
    if(book_update){
        res.status(200).json({message:"updated",Book:book_update})
    }else{
        res.status(400).json({message:"false"})
    }
})

router.get('/find',async(req,res)=>{
    let{title} = req.query
    let find_book = await find(title)
    if(find_book){
        res.status(200).json({message:"sucess",Book:find_book})
    }else{
        res.status(400).json({message:"false"})
    }

})

router.get('/findall',async(req,res)=>{
    let {from ,to} = req.query
    let books = await find_all(parseInt(from),parseInt(to))
    if(books){
        res.status(200).json({message:"sucess",Books:books})
    }else{
        res.status(404).json({message:"failed"})
    }
})

router.get("/findyear",async(req,res)=>{
    let { from, to } = req.query;
    let books = await find_year(parseInt(from),parseInt(to))
    if(books.length > 0){
        res.status(200).json({message:"sucess",Books:books})
    }else{
        res.status(404).json({message:"failed"})
    }
})
router.get("/find-genre", async (req, res) => {
  const { genre } = req.query;

  const books = await find_genre(genre);

  if (books.length > 0) {
    res.status(200).json({ message: "success", books });
  } else {
    res.status(404).json({ message: "no books found" });
  }
});

export default router;