import { MongoClient } from "mongodb";


const uri = "mongodb://localhost:27017/";
const client = new MongoClient(uri); 
export  const db = client.db("mangement")

export const databaseconnection = async()=>{
    await  client.connect()
    .then(()=>{
        console.log("connnected to MongoDB");
        
    })
    .catch(err =>{
        console.log('faild to connected to MonogDb',err)
    })
}
    