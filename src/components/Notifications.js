import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Header from './Header';
import { Pending } from '@mui/icons-material';

const Notifications = () => {
  const [requests, setRequests] = useState([]);
  const [shoprequests, setshoprequests] = useState([]);
  

  useEffect(() => {
    getRequests();
    getshoprequest();
  }, []);

  const getshoprequest = async () => {
    const data = new FormData();
    data.append('user_id', localStorage.getItem("user_id"));
    const response = await axios.post(
        "http://localhost/meditel/check-notifications.php",
        data,
        { headers: { 'Content-Type': 'multipart/form-data' } }
    );
    setshoprequests(response.data.data);
    console.log(response.data);

  }



  const manageaccept = async (requestid,shopid) => {
    
   const data = new FormData();
    data.append('shop_id', shopid);
    data.append('request_id', requestid);
    const response = await axios.post(
        "http://localhost/meditel/accept-shop-request-status.php",
        data,
        { headers: { 'Content-Type': 'multipart/form-data' } }
    );
    console.log(response.data.data);
  }
  
    const managereject = async (requestid,shopid) => {
    
   const data = new FormData();
    data.append('shop_id', shopid);
    data.append('request_id', requestid);
    const response = await axios.post(
        "http://localhost/meditel/reject-shop-request-status.php",
        data,
        { headers: { 'Content-Type': 'multipart/form-data' } }
    );
    console.log(response.data.data);
}






  const getRequests = async () => {
    const data = new FormData();
    data.append('user_id', localStorage.getItem("user_id"));

    try {
      const response = await axios.post(
        "http://localhost/meditel/get-user-requests.php",
        data,
        { headers: { 'Content-Type': 'multipart/form-data' } }
      );

      const fetchedRequests = Array.isArray(response.data.requests)
        ? response.data.requests
        : [];

      setRequests(fetchedRequests);
      console.log(fetchedRequests);
    } catch (error) {
      console.error("Error fetching requests:", error);
    }
  };

  return (
    <div>
      <Header />
      <div className='d-flex col-12 justify-content-center'>
        <div className='col-10'>
          { requests.length > 0 ? requests.map((requestItem, index) => (
            <div key={index} className="col-12 mb-3 mt-4">
              <div className="rounded-3 border-start border-success ms-3 h-100 shadow-sm">
                <div className="card-body d-flex align-items-center p-3">
                  <div className="flex-grow-1 pe-3">
                    <div className='d-flex justify-content-between'>
                      <h5 className="card-title mb-0 fw-bold">
                      Request Id : <span className='text-primary'>{requestItem.request_id}</span>
                      </h5>
                      <h5 className='m-0  ' style={{color:requestItem.status=="Pending"?"orange":"green"}}>{requestItem.status }</h5>
                    </div>

                    <div className='d-flex mt-4'>
                      {Array.isArray(requestItem.medicines) 
                      ? requestItem.medicines.map((med, medIndex) => (
                          <p className='rounded-3 bg-primary text-white px-2 mx-1' key={medIndex}>{med.medicine_name}</p>
                        ))
                      : <p>No medicines</p>
                    }

                    </div>

                  </div>
                </div>
              </div>
            </div>
          )) : ""}
          {shoprequests.length > 0 ? shoprequests.map((requestItem, index) => (
            <div key={index} className="col-12 mb-3 mt-4">
              <div className="rounded-3 border-start border-success ms-3 h-100 shadow-sm">
                <div className="card-body d-flex align-items-center p-3">
                  <div className="flex-grow-1 pe-3">
                    <div className='d-flex justify-content-between'>
                      <h5 className="card-title mb-0 fw-bold">
                      Request Id : <span className='text-primary'>{requestItem['request_id']}</span>
                      </h5>
                      <div class="d-flex gap-2">
  <button onClick={()=>{manageaccept(requestItem['request_id'],requestItem["shop_id"])}} type="button" class="btn btn-outline-success">Accept</button>
  <button onClick={()=>{managereject(requestItem['request_id'],requestItem["shop_id"])}} type="button" class="btn btn-outline-danger">Reject</button>
</div>
                    </div>

                    <div className='d-flex mt-4'>
                      {Array.isArray(requestItem.medicines) 
                      ? requestItem.medicines.map((med, medIndex) => (
                          <p className='rounded-3 bg-primary text-white px-2 mx-1' key={medIndex}>{med.medicine_name}</p>
                        ))
                      : <p>No medicines</p>
                    }

                    </div>

                  </div>
                </div>
              </div>
            </div>
          )) : ""}
        </div>
      </div>
    </div>
  );
};

export default Notifications;
