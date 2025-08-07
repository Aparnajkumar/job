import React from 'react'
import { Button } from 'react-bootstrap';
import Card from 'react-bootstrap/Card';
import ManageJob from './ManageJob';
import { deleteJobDataAPI } from '../Service/allApi';

function JobCard({job,setIsJobAdded,setIsJobUpdated}) {
    console.log(job);
  
    const handleDelete=async(id)=>{
       // console.log(id);
       try {
        const result=await deleteJobDataAPI(id)
        console.log(result);
        setIsJobAdded(result) 
       }
        catch (error) {
        console.log(error);
        
       }
        
    }
    return (
        <>
            <Card style={{ width: '18rem' }}>
                <Card.Body>
                    <Card.Title>{job?.jobTitle}</Card.Title>
                    <Card.Subtitle className="mb-2 text-muted">Company:{job?.company}</Card.Subtitle>
                    <Card.Subtitle className="mb-2 text-muted">Location:{job?.location}</Card.Subtitle>
                    <Card.Subtitle className="mb-2 text-muted">Salary:{job?.salary}</Card.Subtitle>
                    <Card.Text>
                       Description:{ job?.description}
                    </Card.Text>
                    <div className="d-flex justify-content-around">
                        <ManageJob isEdit={true} jobId={job?.id} setIsJobUpdated={setIsJobUpdated}/>
                        <Button onClick={()=>handleDelete(job?.id)} variant='danger'>Delete</Button>
                    </div>
                </Card.Body>
            </Card>

        </>
    )
}

export default JobCard