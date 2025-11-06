import axios from 'axios';
import React, { useEffect } from 'react'
import Header from './components/Header';

const MedicineList = () => {
     const [medicines, setmedicines] = React.useState(null);

    useEffect(() => {
        getissues();
    },[]);
    const getissues = async () => {
        const data = new FormData();
        const response = await axios.post("http://localhost/meditel/get-medicines.php", data, { headers: { 'Content-Type': 'multipart/form-data' } });
        setmedicines(response.data.data);
      console.log(response.data.data);
      
    }
    return (
      
        <div>
            <Header />
            <div className='d-flex justify-content-center '>
           
          <div className='col-10 d-flex flex-wrap'>
           {medicines && medicines.map(
              (medicine) => (
                  <div className="col-12 col-sm-6 col-md-4 col-lg-3 p-2" key={medicine.id}>
      <div 
        className="border rounded-2 p-3 d-flex flex-column h-100 shadow-sm hover-shadow" 
        style={{ cursor: 'pointer', transition: 'box-shadow 0.2s ease-in-out' }}
      >
        {/* Placeholder image - replace with actual src from issues if available */}
        <img 
          src={medicine['medicine_image_url']} 
          alt={medicine['medicine_name']} 
          className="img-fluid rounded mb-2"
          style={{ height: '200px', objectFit: 'cover' }}
        />
        
                                  <h5 className="card-title text-secondary fw-bold">{medicine['medicine_name']}</h5>
                           <hr className='text-primary'></hr>
                           <div className='d-flex w-100 justify-content-between '>
                               <div className='w-50'>
                                   <button type="button" style={{fontSize:'13px'}} className="btn btn-primary ">Add to cart</button>
</div>
                               <div className='w-50'>
                                   <button type="button" style={{fontSize:'13px'}} className="btn btn-success ">Buy online</button>
</div>

                               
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

export default MedicineList
