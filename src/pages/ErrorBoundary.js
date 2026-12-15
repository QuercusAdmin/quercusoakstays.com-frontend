import React from "react";
import Lottie from 'lottie-react';
import errorCatch from '../assets/gif/errorCatch.json';
import Logo from '../assets/img/logolight135x255.png';
import { debugLog, isLoggedIn } from '../utils';
import axiosInstance from "../axiosInstance";
import { baseUrl } from "../config/configuration";

class ErrorBoundary extends React.Component {
 
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
    this.handleButtonClick = this.handleButtonClick.bind(this);
  }
  userDetails=JSON.parse(localStorage.getItem('admin'));
  isLogin=isLoggedIn('admin')
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    const ele = document.getElementById('webpack-dev-server-client-overlay');
    if (ele) {
      ele.style.display = 'none';
    }
    this.setState({ error, errorInfo });
  }

  async handleButtonClick(e) {
    e.preventDefault();

   const payload={
    loginDetails : this.isLogin ? this.userDetails : null,
    details:{
      error:String(this.state.error),
      errorInfo:this.state.errorInfo
    }
   }

    const response=await axiosInstance.post(`${baseUrl}registerError`,payload)
    debugLog("res",response)
    // if(response.status === 200 && isLoggedIn){
    //   window.location.href = '/admin-dashboard';
    //   window.location.reload();
    // }else{
    //   window.location.href = '/';
    // }
    
 }

  render() {
    if (this.state.hasError) {
      debugLog("Error", this.state);
      return (
        <>
          <div className='netScreen'>
            <div className='background'></div>
            <img src={Logo} height={150} />
            <Lottie
              animationData={errorCatch}
              style={{
                width: 150,
                height: 150  ,
                alignItems: "center"
              }}
              loop={true}
            />
            <div className='err-msg'>
              Oh No! Something is Not Right ....
            </div>
            <div className='err-msg1'>
              Our Team is Investigating the Issue. Please Try Again Later !!!
            </div>
            <div className='err-backButton'>
              <button className="btn btn-warning text-white px-4 py-2 rounded-pill shadow-sm fw-bold d-flex align-items-center gap-2 border-0" onClick={this.handleButtonClick} >Back To Home</button>            </div>
          </div>
        </>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;


