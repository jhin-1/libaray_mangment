import { authorModel } from "../../database/models/author.model.js";

export const create = async(namee,nationaltyy)=>{
    let author = await authorModel.insertOne({name:namee,nationalty:nationaltyy})
    return author
}
