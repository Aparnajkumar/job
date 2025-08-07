import { commponApi } from "./commonApi"
import { serverURL } from "./serverUrl"

//add job data
export const addJobDataAPI = async(reqBody)=>{
    return await commponApi("post",`${serverURL}/jobs`,reqBody)
}
//get all job data

export const getallJobDataAPI=async()=>{
    return await commponApi("get",`${serverURL}/jobs`,"")
}
//api to delete job
export const deleteJobDataAPI=async(id)=>{
    return await commponApi("delete",`${serverURL}/jobs/${id}`,"")
}
//api to get edit job data
export const getEditJobDataAPI=async(id)=>{
    return await commponApi("get",`${serverURL}/jobs/${id}`,"")
}

//api to update edit job data
export const updateEditJobDataAPI=async(id,reqBody)=>{
    return await commponApi("put",`${serverURL}/jobs/${id}`,reqBody)
}

