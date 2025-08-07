import React, { useEffect, useState } from 'react'
import JobCard from '../Components/JobCard'
import ManageJob from '../Components/ManageJob'
import { getallJobDataAPI } from '../Service/allApi'

function Dashboard() {
    const [jobData, setJobData] = useState([])
    const[isJobAdded,setIsJobAdded]=useState()
    const[isJobUpdated,setIsJobUpdated]=useState()


    //get job data
    const getallJobs = async () => {
        try {
            const result = await getallJobDataAPI()
            console.log(result);
            setJobData(result.data)

        } catch (error) {
            console.log(error);

        }
    }
    useEffect(() => {
        getallJobs()
    }, [isJobAdded,isJobUpdated])



    
    return (
        <>
            <div className="container mt-5">
                <div className="d-flex justify-content-between">
                    <h1>Dashboard</h1>
                    <ManageJob setIsJobAdded={setIsJobAdded}/>
                </div>
                <div className="row mt-5">

                    {jobData?.length > 0 ?
                        jobData?.map((job) => (
                            <div className="col-md-4">
                                <JobCard job={job} setIsJobAdded={setIsJobAdded} setIsJobUpdated={setIsJobUpdated}/>
                            </div>
                        ))

                        :
                        <h1>No jobs added</h1>
                    }
                </div>


            </div>

        </> 
    )
}

export default Dashboard