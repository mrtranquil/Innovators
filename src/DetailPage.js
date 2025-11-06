import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom'; // For getting issue_id from URL
import Header from './components/Header';
import MapSection from './components/MapSection';
import axios from 'axios';

const DetailPage = () => {
  const { issueid } = useParams();
  const [symptoms, setsymptoms] = useState([]);
  const [medicines, setmedicines] = useState([]);
  const [foodstoeat, setfoodstoeat] = useState([]);
  const [foodstoavoid, setfoodstoavoid] = useState([]);
  const [issuedata, setissuedata] = useState([]);
  const navigate = useNavigate();
 
  useEffect(() => {
    getissuedetails();
  }, []);
  
  const controlcart = async (medicineid) => {
    
    if (localStorage.getItem('user_id') == null) {
        alert("Login first");
    }
    else {
      const data = new FormData();
      data.append('user_id', localStorage.getItem('user_id'));
      data.append('medicine_id', medicineid);
    const response = await axios.post(
      'http://localhost/meditel/add-medicine-to-cart.php',
      data,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    );
    console.log(response.data.data);
    }
}


  const getissuedetails = async () => {
    const data = new FormData();
    data.append('issue_id', issueid);
    const response = await axios.post(
      'http://localhost/meditel/get-issue-details.php',
      data,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    );
    console.log(response.data.data);
    setsymptoms(response.data.data.symptoms);
    setmedicines(response.data.data.medicines);
    setfoodstoeat(response.data.data.foods_to_eat);
    setfoodstoavoid(response.data.data.foods_to_not_eat);
    setissuedata(response.data.data);
   

  };

  // Sample data - replace with API fetch based on issue_id
 


  return (
    <div>
      <Header />
      <div className="d-flex justify-content-center col-12 ">
        <div className="container-fluid py-4 col-10">
          {/* Header: Issue Image, Name, and Caption Stacked on Left */}
          <div className="row mb-4 justify-content-start">
            <div className="col-12 col-md-8">
              <div className="text-start d-flex align-items-center">
                <div className="p-2">
                 <img 
          src={ issuedata['issue_image_url']} 
          alt={issuedata['issue_name']} 
          className="img-fluid rounded mb-2"
          style={{ height: '150px', objectFit: 'cover' }}
        />
                </div>
                <div className="ps-4">
                  <h5 className="display-6 fw-bold text-primary mb-2">
                    {issuedata['issue_name']}
                  </h5>
                  <p className="lead text-muted mb-0">{issuedata['issue_caption']}</p>
                </div>
              </div>
            </div>
            {/* Optional right space for additional content if needed */}
            <div className="col-md-4"></div>
          </div>
          <hr className="text-primary mb-5"></hr>

          {/* Symptoms and Medicines Side by Side */}
          <div className="row mb-5 mt-3">
            {/* Symptoms Left Column */}
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="col-12 d-flex align-items-center">
                <div className="me-4">
                  <div
                    className="bg-primary rounded-3"
                    style={{
                      width: '5px',
                      height: '40px',
                      marginBottom: '30px',
                    }}
                  ></div>
                  <div className="my-2 "></div>
                </div>
                <div className="col-10">
                  <h2 className="h3 mb-3 text-center text-lg-start">
                    Symptoms
                  </h2>
                  <hr className="text-primary mb-4 "></hr>
                </div>
              </div>

              <div className="row">
                {symptoms.map((symptom, index) => (
                  <div key={index} className="col-12 mb-3">
                    <div className="rounded-3 border-start border-success ms-3   h-100  shadow-sm">
                      <div className="card-body d-flex align-items-center justify-content-between p-3">
                        <div>
                           <div className="flex-grow-1 pe-3">
                          <h5 className="card-title mb-0 fw-bold">
                            {symptom['symptom_name']}
                            </h5>
                            
                       </div>
                        </div>
                        <img
                          src={symptom['symptom_img_url']}
                          alt={symptom['symptom_name']}
                          className="rounded"
                          style={{
                            width: '100px',
                            height: '80px',
                            objectFit: 'cover',
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Medicines Right Column */}
            <div className="col-lg-6">
              <div className="col-12 d-flex align-items-center">
                <div className="me-4">
                  <div
                    className="bg-primary rounded-3"
                    style={{
                      width: '5px',
                      height: '40px',
                      marginBottom: '30px',
                    }}
                  ></div>
                  <div className="my-2 "></div>
                </div>
                <div className="col-10">
                  <h2 className="h3 mb-3 text-center text-lg-start">
                    Medicines
                  </h2>
                  <hr className="text-primary mb-4"></hr>
                </div>
              </div>
              <div className="row">
                {medicines.map((medicine, index) => (
                  <div key={index} className="col-12 mb-3">
                    <div className="rounded-3 border-start border-success ms-3 h-100  shadow-sm">
                      <div className="card-body d-flex align-items-center p-3">
                        <div className="flex-grow-1 pe-3">
                          <h5 className="card-title mb-0 fw-bold">
                            {medicine['medicine_name']}
                          </h5>
                          <div className='d-flex justify-content-start mt-3'>
                            <button onClick={() => { controlcart(medicine['medicine_id']) }} type="button" style={{fontSize:'13px'}} className="btn me-1 btn-outline-primary ">Add to cart</button>

                                   <button onClick={()=>{window.location.href = medicine.medicine_url;
}} type="button" style={{fontSize:'13px'}} className="btn ms-1 btn-outline-success ">Buy online</button>

                            </div>
                        </div>
                        <img
                          src={medicine['medicine_img_url']}
                          alt={medicine['medicine_name']}
                          className="rounded"
                          style={{
                            width: '100px',
                            height: '80px',
                            objectFit: 'cover',
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom: Foods to Eat and Foods to Avoid Side by Side */}
          <div className="row ">
            {/* Foods to Eat Left Column */}
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="col-12 d-flex align-items-center">
                <div className="me-4">
                  <div
                    className="bg-primary rounded-3"
                    style={{
                      width: '5px',
                      height: '40px',
                      marginBottom: '30px',
                    }}
                  ></div>
                  <div className="my-2 "></div>
                </div>
                <div className="col-10">
                  <h2 className="h3 mb-3 text-center text-lg-start">
                    Foods to Eat
                  </h2>
                  <hr className="text-primary"></hr>
                </div>
              </div>
              <div className="row ">
                {foodstoeat.map((food, index) => (
                  <div key={index} className="col-12 mb-3 ">
                    <div className="rounded-3 border-start border-success ms-3 h-100  shadow-sm ">
                      <div className="card-body p-3 d-flex jusitfy-content-between ">
                        <div className="w-100">
                          <h5 className="card-title mb-2 fw-bold text-success">
                            {food['food_name']}
                          </h5>
                          <p className="card-text text-muted small mb-2">
                            {food['caption']}
                          </p>
                        </div>
                        <div className="p-2">
                          <img
                            src={food['food_img_url']}
                            alt={food['food_name']}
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
              </div>
            </div>

            {/* Foods to Avoid Right Column */}
            <div className="col-lg-6 ">
              <div className="col-12 d-flex align-items-center">
                <div className="me-4">
                  <div
                    className="bg-primary rounded-3"
                    style={{
                      width: '5px',
                      height: '40px',
                      marginBottom: '30px',
                    }}
                  ></div>
                  <div className="my-2 "></div>
                </div>
                <div className="col-10">
                  <h2 className="h3 mb-3 text-center text-lg-start">
                    Foods to Avoid
                  </h2>
                  <hr className="text-primary"></hr>
                </div>
              </div>
              <div className="row">
                {foodstoavoid.map((food, index) => (
                  <div key={index} className="col-12 mb-3 ">
                    <div className="rounded-3 border-start border-success ms-3 h-100  shadow-sm ">
                      <div className="card-body p-3 d-flex jusitfy-content-between ">
                        <div className="w-100">
                          <h5 className="card-title mb-2 fw-bold text-danger">
                            {food['food_name']}
                          </h5>
                          <p className="card-text text-muted small mb-2">
                            {food.caption}
                          </p>
                        </div>
                        <div className="p-2">
                          <img
                            src={food["food_img_url"]}
                            alt={food["food_name"]}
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
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <MapSection /> */}
    </div>
  );
};

export default DetailPage;
