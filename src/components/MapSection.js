import React, { useEffect, useState } from "react";
import { GoogleMap, useLoadScript, Marker } from "@react-google-maps/api";
import { OverlayView } from "@react-google-maps/api";
import locationpin from '../assets/images/locationpin.png';
import defaultprofile from '../assets/images/profile.png';
import axios from "axios";

const containerStyle = {
  width: "100%",
  height: "400px",
};






const MapSection = () => {


  const [shops, setshops] = useState(null);


  const getshops = async () => {
    const data = new FormData();
    data.append("user_id", localStorage.getItem("userid"));
    const response = await axios.post("http://localhost/meditel/get-shops-with-status.php", data, { headers: { 'Content-Type': 'multipart/form-data' } });
    if (response.data.status === 'success') {
      console.log(response.data.data);
      setshops(response.data.data);
    }
  }


  const [position, setPosition] = useState({ lat: 28.631, lng: 77.209 });

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setPosition({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      });
    }
  }, []);
  useEffect(() => {
  if (!shops) getshops();
}, [shops]);

  
  

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: "AIzaSyBqeTha8kADlRMLaMX9dBdL3rHLrJCyHF4",
  });

  if (!isLoaded) return <div>Loading...</div>;

  return (
    <GoogleMap mapContainerStyle={containerStyle} center={position} zoom={13}>
     
      {shops?shops.map((marker) => (
         <OverlayView
          key={marker.id}
         position={{
  lat: marker.shop_lat,
  lng: marker.shop_lon
}}
           mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
           
        >
           {/* Custom Marker Div */}
           
          <a href={`https://www.google.com/maps/dir/?api=1&destination=${marker['shop_lat']},${marker['shop_lon']}`}
            style={{ position: 'relative', display: 'inline-block' }}>
  {/* Name tooltip */}
  <p
    style={{
      position: 'absolute',
      top: '-15px', // distance above the pointer
      left: '50%',
                transform: 'translateX(-50%)',
     
      backgroundColor: marker.status === "Accepted" 
    ? "lightgreen" 
    : marker.status === "Declined" 
        ? "red" 
        : "white",
      padding: '5px 10px',
      borderRadius: '10px',
      whiteSpace: 'nowrap',
      boxShadow: '0px 2px 5px rgba(0,0,0,0.2)',
      textAlign: 'center',
      zIndex: 2,
    }}
  >
    {marker['shop_name']}
  </p>

  {/* Pointer images */}
  <div
    style={{
      width: '50px',
      height: '50px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
      marginTop: '10px',
    }}
  >
    {/* Base pointer image */}
    <img
      style={{ width: '30px', zIndex: 1 }}
      alt={marker.name}
      src={locationpin}
    />
    {/* Profile image on top of pointer */}
    <img
      style={{
        width: '20px',
        position: 'absolute',
        top: '9px',
        left: '15px',
        borderRadius: '50%',
        zIndex: 2,
      }}
      alt={marker.name}
      src={marker['user_profile_url']==null?defaultprofile:marker['user_profile_url']}
    />
  </div>
</a>

        </OverlayView>
      )):''}
    </GoogleMap>
  );
};

export default MapSection;
