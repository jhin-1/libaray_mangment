import{db} from '../connection.js'


export const bookModel = db.collection("books",{validator:{$and:[{title:{$type:"string"}}]}})