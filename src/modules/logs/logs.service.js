import { logsModel } from "../../database/models/capped.model.js";

export const create = async(logy)=>{
    let logs = await logsModel.insertOne({log:logy})
    return logs
}

export const insert = async(data)=>{
    let log = await logsModel.insertOne(data)
    return log
}