import React, { useState,useEffect } from "react";
import Header2 from '../components/Header2.jsx'
import Footer from '../components/Footer.jsx'
import DOMPurify from 'dompurify';
import { toast } from "react-toastify";
import axiosInstance from "../axiosInstance"
import { baseUrl, SUCCESS } from "../config/configuration.js";

function RefundPolicy() {

    const [data, setData] = useState("");
    const [temp, setTemp] = useState("");

    useEffect(() => {
      const element = document.documentElement;
      element.style.scrollBehavior = 'smooth';
      element.scrollTo(0, 0);
    }, []);

    useEffect(() => {
      handleFetchData();
    }, []);

    const handleFetchData=async()=>{
  
        try {
          const response = await axiosInstance.get(`${baseUrl}/refundPolicy/get`,{
              headers: {"Content-Type":"application/json"}})
          if (response.status === SUCCESS) {
           
            // console.log("Response from server:", response.data.data);
            setData(response.data.data)
            setTemp(DOMPurify.sanitize(response.data.data))
          } 
        } catch (err) {
          toast.error("Something went wrong !!");
        }
    
      }

  return (
    <>
      <Header2/>
      <div className="container-xxl py-5 padding-top-custom padding-bottom-custom" id="locations">
              <div className="container">
                <div className="text-center wow fadeInUp" data-wow-delay="0.02s">
                  <h6 className="section-title bg-white text-center text-primary px-3">
                    Refund and Cancellation Policy
                  </h6>
                  <h1 className="mb-5">Refund Policy Quercus Oak Stays</h1>
                  <div className="wrapper">
                  <div dangerouslySetInnerHTML={{ __html: temp }} />
                </div>
                </div>

              </div>
          </div>
      <Footer />
    </>
  )
}




export default RefundPolicy;


