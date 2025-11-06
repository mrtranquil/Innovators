import axios from 'axios';
import React, { useEffect } from 'react'
import Header from './components/Header';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';




const IssuesList = () => {


    const navigate = useNavigate();

    const [issues, setissues] = React.useState(null);

    useEffect(() => {
        getissues();
    },[]);
    const getissues = async () => {
        const data = new FormData();
        const response = await axios.post("http://localhost/meditel/get-issues.php", data, { headers: { 'Content-Type': 'multipart/form-data' } });
        setissues(response.data.data);
      console.log(response.data.data);
      
    }

  return (
      <div>
          <Header/>
          <div className='col-12 d-flex justify-content-center mt-3'>
              <div className='col-10 d-flex flex-wrap mx-auto'>
                  {issues && issues.map(
              (issues) => (
                  <div className="col-12 col-sm-6 col-md-4 col-lg-3 p-2" key={issues.id}>
      <div 
        onClick={() => navigate(`../detailspage/${issues["issue_id"]}`)} 
        className="border rounded-2 p-3 d-flex flex-column h-100 shadow-sm hover-shadow" 
        style={{ cursor: 'pointer', transition: 'box-shadow 0.2s ease-in-out' }}
      >
        {/* Placeholder image - replace with actual src from issues if available */}
        <img 
          src={issues['issue_image_url']} 
          alt={issues['issue_name']} 
          className="img-fluid rounded mb-2"
          style={{ height: '200px', objectFit: 'cover' }}
        />
        
                                  <h5 className="card-title text-secondary fw-bold">{issues['issue_name']}</h5>
                                  <hr className='text-primary'></hr>
        
        <div className="flex-grow-1">
          <h6 className="text-muted mb-2">Symptoms:</h6>
          <ul className="list-unstyled small text-start mb-0">
            {issues.symptoms.map((symptom, index) => (
              <li key={index} className="mb-1">
                <i className="bi bi-circle-fill me-2 text-primary" style={{ fontSize: '0.75em' }}></i>
{symptom['symptom_name']}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
              )
          )}
              </div>
              
          </div>
      
    </div>
  )
}

export default IssuesList
