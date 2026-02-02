import { bookModel } from "../../database/models/book.model.js";

export const create = async(titlee)=>{
    let book = await bookModel.insertOne({tilte:titlee})
    return book
}

export const add_index = async(n)=>{
    let index = await bookModel.createIndex({title:n})
    return index
}

export const insert = async(data)=>{
    let insert = await bookModel.insertOne(data)
    return insert
} 

export const insertMany = async(data)=>{
    let boook = await bookModel.insertMany(data)
    return  boook
}

export const update = async(titles,yearr)=>{
    let book_update = await bookModel.updateOne({title:titles},{$set:{year:yearr}})
    return book_update
}

export const find = async(title)=>{
    let book  = await bookModel.findOne({title:title})
    return book
}

export const find_all = async(from,to)=>{
    let books = await bookModel.find({$and:[{age:{$gt:from}},{age:{$lte:to}}]})
    return books
}

export const find_year = async(from,to)=>{
    let books = await bookModel.find({$and:[{year:{$gte:from}},{year:{$lte:to}}]}).toArray()
    return books
}
export const find_genre = async (genre) => {
  const books = await bookModel.find({
    genre: { $in: [genre] }
  });
  return books;
};
