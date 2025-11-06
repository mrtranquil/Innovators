import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Header from './components/Header';
import { useNavigate } from 'react-router-dom';

const CartPage = () => {
    const [medicines, setmedicines] = useState([]);
    const navigate = useNavigate();
    useEffect(() => {
        getcarts();
    },[setmedicines]);

     const getcarts = async () => {
         const data = new FormData();
         data.append("user_id", localStorage.getItem('user_id'));
        const response = await axios.post("http://localhost/meditel/get-carts.php", data, { headers: { 'Content-Type': 'multipart/form-data' } });
        setmedicines(response.data.data);
      console.log(response.data.data);
      
    }



    const makerequest = async () => {
        const data = new FormData();
        data.append("user_id", localStorage.getItem("user_id"));
        const response = await axios.post("http://localhost/meditel/make-request.php", data, { headers: { 'Content-Type': 'multipart/form-data' } });
        setmedicines(response.data.data);
        navigate("/notifications")
        
}



    const removecart = async (cartid) => {
        const data = new FormData();
        data.append("user_id", localStorage.getItem('user_id'));
        data.append("cart_id", cartid);
        const response = await axios.post("http://localhost/meditel/remove-cart.php", data, { headers: { 'Content-Type': 'multipart/form-data' } });
        console.log(response.data.data);
        setmedicines(response.data.data);
    }
  return (
      <div>
          <Header/>
          <div className='d-flex justify-content-center'>
          
          <div className='col-10 d-flex flex-wrap '>
              {medicines.map((medicine, index) => (
                  <div key={index} className="col-12 mb-3 col-lg-6 mt-4 ">
                    <div className="rounded-3 border-start border-success ms-3 h-100  shadow-sm ">
                      <div className="card-body p-3 d-flex jusitfy-content-between align-items-center">
                        <div className="w-100">
                          <h5 className="card-title mb-2 fw-bold text-success">
                            {medicine['medicine_name']}
                                  </h5>
                                  <button onClick={() => {removecart(medicine["medicine_id"])  }} type="button" style={{fontSize:'13px'}} className="btn me-1 mt-3 btn-outline-primary ">Remove From cart</button>
                          
                        </div>
                        <div className="p-2">
                          <img
                            src={medicine['medicine_img_url']}
                            alt={medicine['medicine_name']}
                            className="rounded img-fluid "
                            style={{
                              width: '120px',
                              height: '90px',
                              objectFit: 'cover',
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
              ))}
              <div className='d-flex col-12 justify-content-end'>
                      <button onClick={() => { makerequest(); }} type="button" style={{fontSize:'13px'}} className="btn me-1 mt-3 btn-success ">Request Medicines</button>
              </div>
              
          </div>
      
    </div>
      </div>
  )
}

export default CartPage
