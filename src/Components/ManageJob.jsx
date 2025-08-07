import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { addJobDataAPI, getEditJobDataAPI, updateEditJobDataAPI } from '../Service/allApi';


function ManageJob({ isEdit,setIsJobAdded,jobId,setIsJobUpdated }) {
    console.log(jobId);
    
    const [show, setShow] = useState(false);
    const[jobData,setJobData]=useState({
        jobTitle:"",
        company:"",
        location:"",
        salary:"",
        description:""
    })
console.log(jobData);

const handleAddJob=async()=>{
    const{jobTitle,company,location,salary,description}=jobData
    console.log(jobTitle,company,location,salary,description);
    if(!jobTitle||!company||!location||!salary||!description)
    {
        alert(`Fill the form completely`)
    }else{
        try {
            const result=await addJobDataAPI(jobData)
            console.log(result);
            setIsJobAdded(result)
            handleClose()
        } catch (error) {
            console.log(error);
            
        }
    }
}

const handleUpdateJob=async()=>{
    const{jobTitle,company,location,salary,description}=jobData
    console.log(jobTitle,company,location,salary,description);
    if(!jobTitle||!company||!location||!salary||!description)
    {
        alert(`Fill the form completely`)
    }else{
        try {
            const result=await updateEditJobDataAPI(jobId,jobData)
            console.log(result);
            handleClose()
            setIsJobUpdated(result)
        } catch (error) {
            console.log(error);
            
        }
    }
}

const getEditJobData=async()=>{
    try {
            const result=await getEditJobDataAPI(jobId)
            console.log(result);
            setJobData(result.data)
        } catch (error) {
            console.log(error);
        }
}


    const handleClose = () => setShow(false);
    const handleShow = () =>
         {getEditJobData()
            setShow(true);
        }
    return (

        <>
            {isEdit ? <Button variant="primary" onClick={handleShow}>
                Edit Job
            </Button> :
                <Button variant="primary" onClick={handleShow}>
                    Add Job
                </Button>
            }
            <Modal
                show={show}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
            >
                <Modal.Header closeButton>
                    {isEdit ? <Modal.Title>Edit Job</Modal.Title> :
                        <Modal.Title>Add Job</Modal.Title>}
                </Modal.Header>
                <Modal.Body>
                    <div className="">
                        <label htmlFor="">Job Title</label>
                        <input value={jobData?.jobTitle} onChange={(e)=>setJobData({...jobData,jobTitle:e.target.value})} type="text" placeholder='Enter Job Title' className='form-control mt-2' />
                    </div>
                    <div className="">
                        <label htmlFor="">Company</label>
                        <input value={jobData?.company} onChange={(e)=>setJobData({...jobData,company:e.target.value})} type="text" placeholder='Company Name' className='form-control mt-2' />
                    </div>
                    <div className="">
                        <label htmlFor="">Loaction</label>
                        <input value={jobData?.location} onChange={(e)=>setJobData({...jobData,location:e.target.value})} type="text" placeholder='Job Location' className='form-control mt-2' />
                    </div>
                    <div className="">
                        <label htmlFor="">Salary</label>
                        <input value={jobData?.salary} onChange={(e)=>setJobData({...jobData,salary:e.target.value})} type="text" placeholder='Ex:₹10,00,000/year' className='form-control mt-2' />
                    </div>
                    <div className="">
                        <label htmlFor="">Description</label>
                        <textarea value={jobData?.description} onChange={(e)=>setJobData({...jobData,description:e.target.value})} type="text" placeholder='Short job description' className='form-control mt-2' />
                    </div>


                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" >Clear</Button>

                    {isEdit ? <Button variant="primary" onClick={handleUpdateJob}>Update Job</Button>
                        :
                        <Button variant="primary" onClick={handleAddJob}>Add Job</Button>}
                </Modal.Footer>
            </Modal>

        </>
    )
}

export default ManageJob