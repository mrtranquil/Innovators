import React, { useEffect } from 'react'
import { Navbar,Dropdown, Container, Modal, Tabs, Tab, Form, Button, Row, Col, Card, InputGroup, ListGroup } from 'react-bootstrap';
import { useState } from 'react';
 import profile from "../assets/images/profile.png"
import axios from 'axios';
import logo from "../assets/images/logo.png"
import { useNavigate } from 'react-router-dom';
import NotificationsIcon from '@mui/icons-material/Notifications';
const Header = () => {
  const navigate = useNavigate();
    const [showModal, setShowModal] = useState(false);
        const [activeTab, setActiveTab] = useState('user');
    const [isSignup, setIsSignup] = useState(true);


    const [username, setusername] = useState();
    const [useremail, setuseremail] = useState();
    const [userpassword, setuserpassword] = useState();
    const [userphone, setuserphone] = useState();
     const [userphoneemail, setuserphoneemail] = useState('');
  const [shopname, setshopname] = useState('');
  const [shopemail, setshopemail] = useState('');
  const [shoppassword, setshoppassword] = useState('');
  const [shoplan, setshoplan] = useState('longitude');
    const [shoplat, setshoplat] = useState('lantitude');
    const [userdetails, setuserdetails] = useState(null);
    const [userid, setuserid] = useState(null);
    

    const getlocation = () => {
        console.log("fetching location");
        const location = navigator.geolocation.getCurrentPosition((position) => {
            setshoplat(position.coords.latitude);
            setshoplan(position.coords.longitude);
            
        });
}


    const signupuser = async () => {
        const data = new FormData();
        data.append('username', username);
        data.append('useremail', useremail);
        data.append('userphone', userphone);
        data.append('userpassword', userpassword);
        const response = await axios.post("http://localhost/meditel/add-user.php", data, { headers: { 'Content-Type': 'multipart/form-data' } });
        if (response.data.status === 'success') {
            localStorage.setItem("user_id", response.data.session_id);
            setuserid(response.data.session_id); 
        }
    }
    const loginuser = async () => {
        const data = new FormData();
        data.append('userphoneemail', userphoneemail);
        data.append('userpassword', userpassword);
        const response = await axios.post("http://localhost/meditel/user-login.php", data, { headers: { 'Content-Type': 'multipart/form-data' } });
        if (response.data.status === 'success') {
            localStorage.setItem('user_id', response.data.session_id);
            setuserid(response.data.session_id);
        }
    }


    const signupshop = async () => {
        const data = new FormData();
        data.append('shopname', shopname);
        data.append('shopemail', shopemail);
        data.append('shoppassword', shoppassword);
        data.append('shoplon', shoplan);
        data.append('shoplat', shoplat);
        const response = await axios.post("http://localhost/meditel/signup-shop.php", data, { headers: { 'Content-Type': 'mulitipart/form-data' } });
         if (response.data.status === 'success') {
            localStorage.setItem('user_id', response.data.session_id);
            setuserid(response.data.session_id);
        }
    }

    const getuserdetails = async () => {
        const data = new FormData();
        data.append('user_id', localStorage.getItem("user_id"));
        console.log("hello");
        const response = await axios.post("http://Localhost/meditel/get-user-details.php", data, { headers: { 'Content-Type': 'multipart/form-data' } });
        // console.log(response.data.status);
        if (response.data.status === 'success') {
            setuserdetails(response.data);
            console.log(setuserdetails.name);
        }
    }
    

    const logout = () => {
        localStorage.removeItem("user_id");
        setuserid(null);
        setuserdetails(null);
    }

    useEffect(() => {
        getuserdetails();
    },[userid]);

      const handleShowModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setIsSignup(true); // Reset to signup on tab change
    };
    const toggleForm = (signup) => setIsSignup(signup);
    return (
        

  
    <div>
          {/* Header */}
      <Navbar bg="light" expand="lg" style={{ borderBottom: '1px solid #ddd' }}>
          <Container className='d-flex justify-content-between'>
            <img onClick={()=>{navigate("/")}} alt='logo' style={{ width: '150px' }} src={logo}></img>
            <h6 onClick={()=>{navigate("/")}} className='m-0 text-secondary'>Home</h6>
            <h6 onClick={()=>{navigate("/issueslist")}} className='m-0 text-secondary'>Issues</h6>
            <h6 onClick={()=>{navigate("/medicineslist")}} className='m-0 text-secondary'>Medicines</h6>
            <h6 onClick={()=>{navigate("/cart")}} className='m-0 text-secondary'>Cart</h6>
          
            <div className="d-flex align-items-center justify-content-end">
              <NotificationsIcon onClick={()=>{ navigate("/notifications")} } />
            {userdetails == null && (
  <Button variant="primary" onClick={handleShowModal}>
    Login / Signup
  </Button>
)}
                        {
                            userdetails != null && (
                                   <Dropdown>
      <Dropdown.Toggle variant="transparent" className='border-0'>
                      <img style={{borderRadius:"50%"}} className='click' width="50px" src={userdetails?profile:profile} alt="profile" />
                      

      </Dropdown.Toggle>

      <Dropdown.Menu>
                                <Dropdown.Item href="#/action-1">
                                    <input type="file"
                          id="profile_input"
                          style={{ display: "none" }}
                          accept="image/*" onChange={(event) => {  }} />
                          <input type="file"
                          id="profile_input2"
                          style={{ display: "none" }}
                                        accept="image/*" onChange={(event) => { }} />
                                    <div><div onClick={() => { }}>Add profile pic</div></div></Dropdown.Item>
                      <Dropdown.Item onClick={() => {  }}>Remove profile</Dropdown.Item>
                      <Dropdown.Item onClick={() => {
                         ;
                      }}>Update profile</Dropdown.Item>
                      <Dropdown.Item href="#/action-2">Edit</Dropdown.Item>
                      <Dropdown.Item onClick={logout} href="#/action-3">Logout</Dropdown.Item>
        <Dropdown.Item onClick={()=>{}} href="#/action-3">Delete Account</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
                            )
                     }
          </div>
        </Container>
            </Navbar>
            {/* <button onClick={getlocation}>btn</button> */}

      {/* Modal */}
      <Modal show={showModal} onHide={handleCloseModal} centered>
       
        <Modal.Body>
          <Tabs 
            activeKey={activeTab}
            onSelect={handleTabChange}
            id="auth-tabs"
            className="mb-3 mt-3 d-flex justify-content-center "
          >
            <Tab eventKey="user" title="User">
              
              {isSignup ? (
                <Form>
                  <Form.Group className="mb-3">
                    <p className='mt-1 mb-2 ms-1'>Name</p>
                                        <Form.Control onChange={(e) => { setusername(e.target.value) }} type="text" placeholder="Enter your name" />
                                        {/* <Button onClick={()=>{console.log(userphone)}}>btn</Button> */}
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <p className='mt-1 mb-2 ms-1'>Email</p>
                    <Form.Control onChange={(e) => { setuseremail(e.target.value) }} type="email" placeholder="Enter email" />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <p  className='mt-1 mb-2 ms-1'>Password</p>
                    <Form.Control onChange={(e) => { setuserpassword(e.target.value) }} type="password" placeholder="Password" />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <p className='mt-1 mb-2 ms-1'>Phone Number</p>
                    <Form.Control onChange={(e) => { setuserphone(e.target.value) }} className='' type="tel" placeholder="Enter phone number" />
                  </Form.Group>
                                    <Button onClick={signupuser} className='w-100 d-flex justify-content-center mb-3 mt-4' variant="primary" >
                    Sign Up
                                  </Button>
                                  <div className="d-flex justify-content-center mb-3 w-100">
                                    
                <Button className='w-100' variant={!isSignup ? 'success' : 'outline-success'} onClick={() => toggleForm(false)}>
                  Login 
                </Button>
              </div>
                </Form>
              ) : (
                <Form>
                  <Form.Group className="mb-3">
                    <p className='mt-1 mb-2 ms-1'>Email or Phone Number</p>
                    <Form.Control onChange={(e) => { setuserphoneemail(e.target.value) }} type="text" placeholder="Enter email or phone" />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <p className='mt-1 mb-2 ms-1'>Password</p>
                    <Form.Control onChange={(e) => { setuserpassword(e.target.value) }} type="password" placeholder="Password" />
                  </Form.Group>
                  <Button className='w-100 d-flex justify-content-center mb-3 mt-4' variant="primary" onClick={loginuser}>
                    Login
                                  </Button>
                                      <div className="d-flex justify-content-center mb-3 w-100">
               <Button className="w-100" variant={isSignup ? 'success' : 'outline-success'} onClick={() => toggleForm(true)} >
                  Sign Up
                </Button>
                
              </div>
                                      
                </Form>
              )}
            </Tab>
            <Tab eventKey="medical" title="Medical Shop">
             
              {isSignup ? (
                <Form>
                  <Form.Group className="mb-3">
                   <p className='mt-1 mb-2 ms-1 mt-3'>Name of Medical Shop</p>
                    <Form.Control onChange={(e) => { setshopname(e.target.value) }}  type="text" placeholder="Enter shop name" />
                  </Form.Group>
                  <Form.Group className="mb-3">
                   <p className='mt-1 mb-2 ms-1'>Email</p>
                    <Form.Control onChange={(e) => { setshopemail(e.target.value) }} type="email" placeholder="Enter email" />
                  </Form.Group>
                  <Form.Group className="mb-3">
                   <p className='mt-1 mb-2 ms-1'>Password</p>
                    <Form.Control onChange={(e) => { setshoppassword(e.target.value) }} type="password" placeholder="Password" />
                  </Form.Group>
                  <Form.Group className="mb-3">
                   <p className='mt-1 mb-2 ms-1'>Location :  <span className='text-primary ' onClick={getlocation} style={{fontSize:'13px'}}>Click here</span><span> to get current location </span></p>
                                        <Form.Control onChange={(e) => { setshoplan(e.target.value) }} type="text" placeholder={shoplan} />
                                        <Form.Control className='mt-2' onChange={(e) => { setshoplat(e.target.value) }} type="text" placeholder={shoplat} />
                  </Form.Group>
                   <Button className='w-100 d-flex justify-content-center mb-3 mt-4' variant="primary" onClick={signupshop}>
                    Sign Up
                                  </Button>
                                  <div className="d-flex justify-content-center mb-3 w-100">
                                    
                <div className="d-flex justify-content-center mb-3 w-100">
                                    
                <Button className='w-100' variant={!isSignup ? 'success' : 'outline-success'} onClick={() => toggleForm(false)}>
                  Login 
                </Button>
              </div>
              </div>
                </Form>
              ) : (
                <Form>
                  <Form.Group className="mb-3">
                    <p className='mt-1 mb-2 ms-1'>Email or Phone Number</p>
                    <Form.Control type="text" placeholder="Enter email or phone" />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <p className='mt-1 mb-2 ms-1'>Password</p>
                    <Form.Control type="password" placeholder="Password" />
                  </Form.Group>
                  <Button className='w-100 d-flex justify-content-center mb-3 mt-4' variant="primary" type="submit">
                    Login
                                  </Button>
                                      <div className="d-flex justify-content-center mb-3 w-100">
               <Button className="w-100" variant={isSignup ? 'success' : 'outline-success'} onClick={() => toggleForm(true)} >
                  Sign Up
                </Button>
                
              </div>
                </Form>
              )}
            </Tab>
          </Tabs>
        </Modal.Body>
      </Modal>
    </div>
  )
}

export default Header
