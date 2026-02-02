import experss from "express";
import { databaseconnection } from "./database/connection.js";
import BookRouter from "./modules/books/book.controller.js";
import AuthorRouter from "./modules/author/author.controller.js";
import LogsRouter from "./modules/logs/logs.controller.js"
export const bootstrap = async()=>{
    const app = experss();
    const port = 3000 ;
    app.use(experss.json())
    app.use('/collection',BookRouter)
    app.use('/collection',AuthorRouter)
    app.use('/collection',LogsRouter)
    // database connection
    await databaseconnection()



    app.listen(port,()=>console.log(`server is running in port ${port}`))
    
} 