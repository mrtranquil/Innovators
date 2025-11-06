import React, { useEffect } from 'react'
import  { useState } from 'react';
import { Navbar, Container, Modal, Tabs, Tab, Form, Button, Row, Col, Card, InputGroup, ListGroup } from 'react-bootstrap';
import Header from './components/Header';
import MapSection from './components/MapSection';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
const HomePage = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSymptom, setSelectedSymptom] = useState(null);
  const [symptomsearch, setsymptomsearch] = useState("");
  const [symptomslist, setsymptomslist] = useState([]);
  const [resultsymptoms, setresultsymptoms] = useState([]);

const [symptoms, setSymptoms] = useState([]);

  useEffect(() => {
    // console.log(symptoms[0]);
    getmatchpercentage();
  },[symptoms]);

  const getsymtoms = async () => {
    const data = new FormData();
    data.append('symptom',symptomsearch)
    const response = await axios.post(
      'http://localhost/meditel/searchsymptom.php',
      data,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    );
    // console.log(response.data.data);
    setsymptomslist(response.data.data);
  }
  useEffect(() => {
    getsymtoms();
    // getmatchpercentage();

  }, [symptomsearch]);
  


const getmatchpercentage = async () => {
  try {
    // Convert the symptom objects to names (if needed)
    const symptomNames = symptoms.map(sym => sym['symptom_name']);

    const response = await axios.post(
      "http://localhost/meditel/verifyissue.php",
      { symptoms: symptomNames }, // send as JSON object
      { headers: { "Content-Type": "application/json" } }
    );
    setresultsymptoms(response.data.data);
    console.log("Response:", response.data);
  } catch (error) {
    console.error("Error:", error);
  }
};

  

  const handleSymptomSelect = (selectedSymptom) => {
  // Add the selected symptom into the array
  setSymptoms((prevSymptoms) => [...prevSymptoms, selectedSymptom]);
};
  const handlesymptomclose = (symptomName) => {
   
  setSymptoms((prevSymptoms) =>
    prevSymptoms.filter((sym) => sym.symptom_name !== symptomName)
  );
};


  
  return (
      <div>
  <Header/>

      {/* Banner with Search */}
      <div style={{ backgroundColor: '#ADD8E6', padding: '100px 0', textAlign: 'center' }}>
        <Container>
          <h2 style={{ marginBottom: '20px' }}>Search for Symptoms</h2>
          <InputGroup className="mx-auto" style={{ maxWidth: '600px' }}>
  <Form.Control
    value={symptomsearch}
    onChange={(e) => setsymptomsearch(e.target.value)}
    type="text"
    placeholder="Enter symptom..."
  />
          </InputGroup>
    <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }}>
<div style={{ width: '100%', maxWidth: '600px'}} className='d-flex bg-white justify-content-center flex-wrap'>
            {symptoms ? symptoms.map((symptom) => (
              <div className='d-flex bg-primary aling-items-center text-white p-1 rounded-4 mx-1 px-2 my-2 '><p className='m-0 me-1 ms-2  '>{symptom["symptom_name"]}</p><i onClick={()=>{handlesymptomclose(symptom["symptom_name"])} } class="bi bi-x"></i></div>
            )):''}

          </div>
          </div>
<div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }}>
  <ListGroup style={{
      position: 'absolute',
      top: '0px', // adjust based on input
      width: '100%',
      maxWidth: '600px',
      zIndex: 1000,
      backgroundColor: '#fff'
  }}>
    {symptomslist && symptomslist.map((sym, index) => (
      <ListGroup.Item key={index} action onClick={() => handleSymptomSelect(sym)}>
        {sym.symptom_name}
      </ListGroup.Item>
    ))}
  </ListGroup>
</div>
        </Container>
      </div>
      <div className='d-flex justify-content-center '>
        <div className='d-flex col-8 py-5 flex-wrap'>
{
        resultsymptoms ? resultsymptoms.map((issues) => (
           <div className="col-12 col-sm-6 col-md-6 col-lg-4 p-2" key={issues.id}>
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
               <h6 
  className="mb-2" 
  style={{ color: issues.match_percentage > 50 ? 'green' : 'orange' }}
>
  {issues.match_percentage}% Match
</h6>

          
        </div>
      </div>
    </div>
        )):''
}
      </div>
      </div>
      
          
          <MapSection/>
    </div>
  )
}

export default HomePage
