import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Home() {
    const navigate = useNavigate()
    return (
        <>
            <div className='row'>
                <div className="col-3"></div>
                <div className='col-6'>
                    <div className="text-danger d-flex justify-content-center align-items-center w-100 h-100 flex-column">
                        <h1>JOB PORTAL</h1>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae soluta maxime aperiam maiores obcaecati quas consectetur vel doloremque vero, esse sit aut eos cumque veniam modi nemo, magnam dicta recusandae.</p>
                        <button onClick={() => navigate("/dashboard")} type="button" className='btn btn-primary'>Manage Job</button>
                    </div>
                </div>
                <div className="col-3"></div>
            </div>
        </>
    )
}

export default Home