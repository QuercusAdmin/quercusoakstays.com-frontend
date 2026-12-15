import React, { useState,useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate,useLocation, Link } from 'react-router-dom';
import { 
  FiHome, FiPlus, FiList, FiUser, FiMenu, FiX, 
  FiMap, FiChevronRight, FiBell, FiLogOut,
  FiSettings
} from 'react-icons/fi';
import { FaPhone, FaCog, FaGift, FaNewspaper, FaCross, FaQuestion } from 'react-icons/fa';

import { toast } from "react-toastify";
import axiosInstance from "../axiosInstance.js"
import { baseUrl} from '../config/configuration.js'
import * as XLSX from 'xlsx';

const initialLocationData= {
  _id : null,
  label : "",
  value : "",
  image : "",
  orgImage : "",
  upcomming : false,
  show : true
}

const initialAdminFormData = {
  _id : '',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  countryCode: '+91',
  profilePic : '',
  password: '',
  confirmPassword : '',
  userType: 'admin', 
  status: 'active',    
  permission: []
};

const initialPropertyData={
    title: "",
    tag: "",
    locality: "",
    description: "",
    propertyType: "Villa",
    location: "",
    mapLocation: "",
    address: "",
    price: 0,
    spaceDetails: {
      bedrooms: 0,
      bathrooms: 0,
      guests: 0,
      size: "",
      livingArea: false,
      diningArea: false,
      kitchen: 'staff',
      driverAccommodation: false
    },
    amenities: [],
    badges: [],
    featured: false,
    images: [],
    rooms: [],
    specialFeatures: "",
    rating: 4.5,
    isTaxable: true,
    show: true,
}

const ADMIN_PERMISSIONS = [
  "dashboard",
  "properties",
  "addAdmin",
  "updateAdmin",
  "configuration",
  "enquiries",
  "queries",
  "newsletter",
  "locations",
];

const DashboardAdminPanel = () => {
  const navigate = useNavigate();
  const [activeMenuItem, setActiveMenuItem] = useState('dashboard');
  const [isMobile, setIsMobile] = useState(window.innerWidth < 992);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [properties, setProperties] = useState(false);
  const [newPropertyData, setNewPropertyData] = useState(initialPropertyData);
  const [newPropertyAddModalOpen, setNewPropertyAddModal] = useState(false);
  const [subscribers, setSubscribers] = useState([]);
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const [locationAddType, setLocationAddType] = useState('add');
  const [imageFile, setImageFile] = useState('');
  const [imageOrgFile, setImageOrgFile] = useState('');
  const [locationAddData, setLocationAddData] = useState(initialLocationData);
  const [locationsData, setLocationsData] = useState([]);
  const [totalLocationCount, setTotalLocationCount] = useState(0);
  const [totalLiveLocationCount, setTotalLiveLocationCount] = useState(0);
  const [totalUpcommingLocationCount, setTotalUpcommingLocationCount] = useState(0);

  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [totalErrorCount, setTotalErrorCount] = useState(0);
  const [totalResolvedErrorCount, setTotalResolvedErrorCount] = useState(0);
  const [totalUnresolvedErrorCount, setTotalUnresolvedErrorCount] = useState(0);
  const [limit, setLimit] = useState(10);

  const [adminsList, setAdminsList] = useState([]);
  const [totalAdminCount, setTotalAdminCount] = useState(0);
  const [totalAdminActiveCount, setTotalAdminActiveCount] = useState(0);
  const [totalAdminInactiveCount, setTotalAdminInactiveCount] = useState(0);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [changePassword, setChangePassword] = useState(false);
  const [adminModalType, setAdminModalType] = useState('add');
  const [adminFormData, setAdminFormData] = useState(initialAdminFormData);
  const [selectedAdminId, setSelectedAdminId] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  let adminData= JSON.parse(localStorage.getItem('admin'));
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (activeMenuItem === 'newsletter') {
      fetchSubscribers(currentPage);
    }
    if (activeMenuItem === 'locations') {
      fetchLocations(currentPage);
    }
    if (activeMenuItem === 'error' && adminData?.userType ==='developer') {
      fetchErrors(currentPage);
    }
    if (activeMenuItem === 'adminSettings') {
      fetchAdmins(currentPage);
    }
  }, [activeMenuItem, currentPage,limit]);


  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 992);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);


  useEffect(() => {
    setCurrentPage(1)
    setTotalPages(1)
  }, [activeMenuItem]);

  useEffect(() => {
    if (activeMenuItem === 'newsletter') {
      fetchSubscribers(currentPage);
    }
    if (activeMenuItem === 'error' && adminData?.userType ==='developer') {
      fetchErrors(currentPage);
    }
    if (activeMenuItem === 'adminSettings') {
      fetchAdmins(currentPage);
    }
    if (activeMenuItem === 'locations') {
      fetchLocations(currentPage);
    }
  }, [])


  const fetchLocations = async (page) => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(`${baseUrl}location/get/all?page=${page}&limit=${limit}`);
        if (response?.status ===200) {
          setLocationsData(response.data.data.list || []);
          setTotalPages(response.data.data.totalPages || 1);
          setTotalLocationCount(response.data.data.totalCount || 0);
          setTotalLiveLocationCount(response.data.data.liveCount || 0);
          setTotalUpcommingLocationCount(response.data.data.upcommingCount || 0);

        }
    } catch (err) {
        toast.error("Unable to Fetch Locations. Please Try Again Later  !!");
    } finally {
      setLoading(false);
    }
  };

  const fetchSubscribers = async (page) => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(`${baseUrl}newsletter/subscriber/get?page=${page}&limit=${limit}`);
      if (response?.status ===200) {
        setSubscribers(response.data.data.list || []);
        setTotalPages(response.data.data.totalPages || 1);
        setTotalCount(response.data.data.totalCount || 0);
      }
    } catch (error) {
      toast.error("Unable to Fetch Subscribers. Please Try Again Later  !!");
    } finally {
      setLoading(false);
    }
  };

  const fetchAdmins = async (page) => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(`${baseUrl}admin/list?page=${page}&limit=${limit}`);

      if (response?.status === 200) {
        setAdminsList(response.data.data.list || []);
        setTotalPages(response.data.data.totalPages || 1);
        setTotalAdminCount(response.data.data.totalCount || 0);
        setTotalAdminActiveCount(response.data.data.activeCount || 0);
        setTotalAdminInactiveCount(response.data.data.inactiveCount || 0);

      }
    } catch (error) {
      console.error('Error fetching admins:', error);
      toast.error("Unable to Fetch Team Members. Please Try Again Later  !!");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleAdminStatus = async (item) => {
    const newStatus = item.status === 'active' ? 'inactive' : 'active';

    try {
      let sendObj = {

        _id : item?._id,
        status :newStatus,
        flow :'toggle'
      }
      const res = await axiosInstance.put(`${baseUrl}admin/update`,sendObj);

      if (res?.status === 200 ) {
        toast.success(`User Status Updated to ${newStatus?.charAt(0)?.toUpperCase() + newStatus.slice(1)} Successfully !!`);
        fetchAdmins(currentPage)
      } 
    } catch (error) {
        toast.error('Unable to Update Status. Please Try Again Later !!');
    }
  };

  const handleDeleteAdmin = async (adminId) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this member?');
    if (!confirmDelete) return;

    try {
      setLoading(true);
      const response = await axiosInstance.delete(`${baseUrl}admin/delete?_id=${adminId}`);

      if (response?.status ===200) {
        toast.success("Team Member Deleted Successfully");
        setAdminsList((prev) => prev.filter((admin) => admin._id !== adminId));
        fetchAdmins(currentPage);
      } 
    } catch (error) {
      console.error('Error deleting admin:', error);
      toast.error("Unable to Delete Team Member. Please Try Again Later  !!");
    } finally {
      setLoading(false);
    }
  };

  const handleAddAdmin = async (e) => {

    e.preventDefault()

    try {

      setLoading(true);

      let formValid = handleValidationAddAdmin();

      if(formValid){

        if (adminModalType === 'add') {
          const sendObj = {
            firstName: adminFormData.firstName,
            lastName: adminFormData.lastName,
            email: adminFormData.email,
            phone: adminFormData.phone,
            countryCode: adminFormData.countryCode || '+91',
            password: adminFormData.password,
            userType: adminFormData.userType,
            status: adminFormData.status,
            permission:  adminFormData.userType === 'subAdmin' ? adminFormData.permission : ADMIN_PERMISSIONS
          };

          const response = await axiosInstance.post(`${baseUrl}admin/create`,sendObj);

          if (response?.status ===200) {
            toast.success("Team Member Added Successfully !!");

            setIsAdminModalOpen(false);
            setAdminModalType('add');
            setSelectedAdminId(null);
            setImageFile('');
            setImageOrgFile('');
            setAdminFormData(initialAdminFormData);
            fetchAdmins(currentPage);
          }

        } 
        else {
          // Update existing Admin
          const payload = {
            _id: selectedAdminId,
            firstName: adminFormData.firstName,
            lastName: adminFormData.lastName,
            email: adminFormData.email,
            phone: adminFormData.phone,
            countryCode: adminFormData.countryCode,
            userType: adminFormData.userType,
            status: adminFormData.status,
            permission: adminFormData.permission
          };

          // Only send password if updated
          if (adminFormData.password?.trim()) {
            payload.password = adminFormData.password;
          }

          const res = await axiosInstance.put(`/api/admin/update/${selectedAdminId}`, payload);

          if (res?.data?.status === 200 || res?.data?.success) {
            toast.success(res?.data?.message || 'Member updated successfully');
            setIsAdminModalOpen(false);
            setAdminFormData(initialAdminFormData);
            fetchAdmins();
          } else {
            toast.error(res?.data?.message || 'Failed to update member');
          }
        }
      }
    } catch (error) {

      console.error('Error submitting admin form:', error);
      toast.error(adminModalType ==='add'? "Unable to Add Team Member. Please Try Again Later  !!" : "Unable to Update Team Member. Please Try Again Later  !!");
    } finally {
      setLoading(false);
    }

  };

  const handleLocationEditAdd = async (e,type, loc) => {
    e.stopPropagation(); 


    if(type === 'edit'){

      setImageOrgFile(loc?.image)

      setLocationAddData({
        _id : loc?._id,
        label : loc?.label,
        value : loc?.value,
        image : loc?.image,
        orgImage :  loc?.image,
        upcomming : loc?.upcomming,
        show : loc?.show
      })
    }

    setLocationAddType(type)
    setIsLocationModalOpen(true);
  };

  const handleDeleteLocation = async (e, loc) => {
    e.stopPropagation(); 
    if (!window.confirm("Are you sure you want to Delete this Location?")) return;

    try {
      const response = await axiosInstance.delete(`${baseUrl}location/delete?_id=${loc?._id}`);

      if (response?.status ===200) {
        toast.success("Location Removed Successfully !!");
        fetchLocations(currentPage);
      }
    } catch (error) {
      console.error("Delete Loaction error:", error);
      toast.error("Unable to Delete Location. Please Try Again Later  !!");
    }
  };

  const handleToggleVisibility = async (e, loc) => {
    e.stopPropagation(); 
    if (!window.confirm(loc?.show ? `Are you sure you want to hide this Location?`  : `Are you sure you want to make this Location Live?`)) return;

    try {

      let locdata = { 
        _id : loc?._id,
        show : !loc?.show,
        flow : 'toggle'
      }

      const response = await axiosInstance.put(`${baseUrl}location/update`,locdata);

      if (response?.status ===200) {
        toast.success("Location Visibility Updated Successfully !!");
        fetchLocations(currentPage);
      }
    } catch (error) {
      console.error("updatwe Loaction error:", error);
      toast.error("Unable to update Location Visibility. Please Try Again Later  !!");
    }
  };

  const handleSubmitLocation = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (locationAddType === "edit") {

      let imageUpdated =  locationAddData?.orgImage !== locationAddData?.image 

      try {

        let locdata = {
          _id :  locationAddData?._id,
          label : locationAddData?.label,
          value : locationAddData?.value,
          image : imageFile,
          orgImage : imageOrgFile,
          upcomming : locationAddData?.upcomming,
          show : locationAddData?.show,
          imageUpdated : imageUpdated,
          flow : 'update'
        }

        const response = await axiosInstance.put(`${baseUrl}location/update`,locdata);

        if (response?.status ===200) {
          toast.success("Location Details Updated Successfully !!");
          setImageOrgFile('')
          setImageFile('')
          setLocationAddType('add')
          setLocationAddData(initialLocationData)
          setIsLocationModalOpen(false);          
          fetchLocations(currentPage);
        }

      } catch (error) {
          console.error("update Loaction error:", error);
          toast.error("Unable to update Location Details. Please Try Again Later  !!");
        
      }
      finally {
        setLoading(false);
      }
          
    } 
    
    else {

      try {

        let locdata = {
          label : locationAddData?.label,
          value : locationAddData?.value,
          image : imageFile,
          upcomming : locationAddData?.upcomming,
          show : locationAddData?.show,
        }

        const response = await axiosInstance.post(`${baseUrl}location/add`,locdata);

        if (response?.status ===200) {
          toast.success("Location Details Added Successfully !!");
          setImageOrgFile('')
          setImageFile('')
          setLocationAddType('add')
          setLocationAddData(initialLocationData)
          setIsLocationModalOpen(false);          
          fetchLocations(currentPage);
        }

      } catch (error) {
          console.error("update Loaction error:", error);
          toast.error("Unable to add Location Details. Please Try Again Later  !!");
        
      }
      finally {
        setLoading(false);
      }
    }

    
  };

  const toCamelCase = (str) => {
    return str
      .trim()
      .toLowerCase()
      .replace(/[^a-zA-Z0-9]+(.)/g, (match, chr) => chr.toUpperCase());
  };

  const handleLocationInputChange = (field, val) => {
    setLocationAddData((prev) => {

      if (field === "label") {
        return {
          ...prev,
          label: val,
          value: toCamelCase(val),
        };
      }

      return {
        ...prev,
        [field]: val,
      };
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to Delete this Subscriber?")) return;

    try {
      const response = await axiosInstance.delete(`${baseUrl}newsletter/subscriber/delete?id=${id}`);

      if (response?.status ===200) {
        toast.success("Subscriber Removed Successfully !!");
        fetchSubscribers(currentPage);
      }
    } catch (error) {
      console.error("Delete subscriber error:", error);
      toast.error("Unable to Delete Subscribers. Please Try Again Later  !!");
    }
  };

  const exportToExcelNewsletter = async () => {
    try {

      const exportData = ( subscribers).map((item, index) => ({
        "S.No": index + 1,
        "Email Address": item.email,
        "Subscription Date": item.createdAt ? new Date(item.createdAt).toLocaleString() : 'N/A'
      }));

      const worksheet = XLSX.utils.json_to_sheet(exportData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Subscribers");

      worksheet["!cols"] = [{ wch: 8 }, { wch: 35 }, { wch: 25 }];

      XLSX.writeFile(workbook, `Newsletter_Subscribers_${new Date().toISOString().slice(0, 10)}.xlsx`);

      toast.success("Excel Exported successfully !!");

    } catch (error) {

      toast.error("Unable to export Excel File. Please Try Again Later  !!");
    }
  };

  const fetchErrors = async (page) => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(`${baseUrl}errors/get?page=${page}&limit=${limit}`);
      if (response?.status ===200) {
        setErrors(response.data.data.list || []);
        setTotalPages(response.data.data.totalPages || 1);
        setTotalErrorCount(response.data.data.totalCount || 0);
        setTotalResolvedErrorCount(response.data.data.resolvedCount || 0);
        setTotalUnresolvedErrorCount(response.data.data.unresolvedCount || 0);

      }
    } catch (error) {
      toast.error("Unable to Fetch Erro. Please Try Again Later  !!");
    } finally {
      setLoading(false);
    }
  };

  const handleResolve = async (id) => {
    if (!window.confirm("Are you sure you want to mart this Error as Resolved ?")) return;

    try {
      const response = await axiosInstance.post(`${baseUrl}errors/resolve?id=${id}`);

      if (response?.status ===200) {
        toast.success("Error Marked as Resolved Successfully !!");
        fetchErrors(currentPage);
      }
    } catch (error) {
      console.error("resolve error:", error);
      toast.error("Unable to Resolve Error. Please Try Again Later  !!");
    }
  };

  const exportToExcelError = async () => {
    try {

      const exportData = ( subscribers).map((item, index) => ({
        "S.No": index + 1,
        "Email Address": item.email,
        "Subscription Date": item.createdAt ? new Date(item.createdAt).toLocaleString() : 'N/A'
      }));

      const worksheet = XLSX.utils.json_to_sheet(exportData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Subscribers");

      worksheet["!cols"] = [{ wch: 8 }, { wch: 35 }, { wch: 25 }];

      XLSX.writeFile(workbook, `Newsletter_Subscribers_${new Date().toISOString().slice(0, 10)}.xlsx`);

      toast.success("Excel Exported successfully !!");

    } catch (error) {

      toast.error("Unable to export Excel File. Please Try Again Later  !!");
    }
  };
    
  let handleValidationAddAdmin = () => {

    let formIsValid = true;

    if (!adminFormData?.firstName?.trim()) {
      toast.error("Please Enter First Name !!");
      formIsValid = false;
    } 
  
    else if (!adminFormData?.lastName?.trim()) {
      toast.error("Please Enter Last Name !!");
      formIsValid = false;
    }   
    
    else if (!adminFormData?.email?.trim()) {
      toast.error("Please Enter Email !!");
      formIsValid = false;
    }    

    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adminFormData?.email?.trim())) {
      toast.error("Please Enter Valid Email !!");
      formIsValid = false;
    }
    
    else if (!adminFormData?.phone?.trim()) {
      toast.error("Please Enter Phone Number !!");
      formIsValid = false;
    } 

    else if (adminFormData?.phone?.length !== 10) {
      toast.error("Please Enter Valid Phone Number !!");
      formIsValid = false;
    }    

    else if (!adminFormData?.profilePic) {
      toast.error("Please Upload Profile Photo !!");
      formIsValid = false;
    }
    
    else if (!adminFormData?.password) {
      toast.error("Please Enter Password !!");
      formIsValid = false;
    } 

    else if (adminFormData?.password.length < 8) {
      toast.error("Password Must Be At Least 8 Characters Long !!");
      formIsValid = false;
    } 

    else if (!adminFormData?.confirmPassword) {
      toast.error("Please Enter Confirm Password !!");
      formIsValid = false;
    }   
    
    else if (adminFormData?.password !== adminFormData?.confirmPassword) {
      toast.error("Passwords Do Not Match !!");
      formIsValid = false;
    }

    else if (adminFormData?.userType === "subAdmin" )
     {
      if (!adminFormData?.permission || adminFormData?.permission.length === 0) {
        toast.error("Please Select At Least One Permission !!");
        formIsValid = false;
      }
    }

    return formIsValid;
  };

  const handleLogout=async(e)=>{
     e.preventDefault();

      let data={  
        _id: adminData?._id,
      }

      try {
        const response = await axiosInstance.post(`${baseUrl}admin/logout`, data,{
            headers: {"Content-Type":"application/json", 'Authorization' : adminData?.jwtToken }})

        if (response.status === 200) {

            window.localStorage.clear();
            toast.success("Logout Successfull !!");
            navigate('/login')
        }
      
     
      } catch (err) {

        toast.error("Unable to Logout at the Current Moment. Please Try Again Later !!");
 
      }


    
  }

  const handleInputChange = (field, value) => {
    if (field === "userType") {
      const isPrivileged = value === "developer" || value === "admin";

      setAdminFormData((prev) => ({
        ...prev,
        [field]: value,
        permissions: isPrivileged ? ADMIN_PERMISSIONS : [],
      }));
    } else {
      setAdminFormData((prev) => ({
        ...prev,
        [field]: value,
      }));
    }
  };

  const handlePermissionToggle = (perm) => {
    setAdminFormData((prev) => {
      const exists = prev.permission.includes(perm);
      const updated = exists 
        ? prev.permission.filter((p) => p !== perm)
        : [...prev.permission, perm];
      return { ...prev, permission: updated };
    });
  };

  const handleOpenAdd = () => {
    setAdminModalType('add');
    setSelectedAdminId(null);
    setImageFile('');
    setImageOrgFile('');
    setAdminFormData(initialAdminFormData);
    setIsAdminModalOpen(true);
  };

  const handleOpenEdit = (admin) => {
    setAdminModalType('edit');
    setSelectedAdminId(admin._id);
    setImageFile('');
    setChangePassword(false)
    setImageOrgFile(admin.profilePic);
    setAdminFormData({
      _id : admin._id,
      firstName: admin.firstName,
      lastName: admin.lastName,
      email: admin.email,
      phone: admin.phone,
      profilePic : admin.profilePic,
      countryCode: admin.countryCode,
      password: '', 
      userType: admin.userType,
      status: admin.status,
      permission: admin.permission
    });
    setIsAdminModalOpen(true);
  };

  const handleCloseAdmin = () => {
    setAdminModalType('add');
    setSelectedAdminId(null);
    setImageFile('');
    setImageOrgFile('');
    setAdminFormData(initialAdminFormData);
    setIsAdminModalOpen(false);
  };

  const handleAddProperty=async(e)=>{
     e.preventDefault();

      let data={  
        _id: adminData?._id,
      }

      try {
        // const response = await axiosInstance.post(`${baseUrl}admin/logout`, data,{
        //     headers: {"Content-Type":"application/json", 'Authorization' : adminData?.jwtToken }})

        // if (response.status === 200) {

        //     window.localStorage.clear();
        //     toast.success("Logout Successfull !!");
        //     navigate('/login')
        // }
      
     
      } catch (err) {

        toast.error("Unable to Logout at the Current Moment. Please Try Again Later !!");
 
      }


    
  }

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);


  const NavItem = ({ id, icon, label }) => {
    const isActive = activeMenuItem === id;
    return (
      <button
        onClick={() => {
          setActiveMenuItem(id);
          setIsMobileMenuOpen(false); 
        }}
        className={`btn w-100 d-flex align-items-center border-0 px-4 py-3 mb-2 rounded-3 transition-all ${
          isActive ? 'shadow text-white' : 'text-muted hover-bg-light'
        }`}
        style={{ 
          backgroundColor: isActive ? 'var(--primary)' : 'transparent',
          fontWeight: isActive ? '600' : '400',
          letterSpacing: '0.5px'
        }}
      >
        <span className="me-3 fs-5">{icon}</span>
        <span className="flex-grow-1 text-start">{label}</span>
        {isActive && <FiChevronRight className="opacity-75" />}
      </button>
    );
  };

console.log(" adminData?._id === adminFormData?._id",adminData,adminFormData,imageFile,imageOrgFile)
  return (
    <div >
      <div className="d-flex vh-100 overflow-hidden" style={{ backgroundColor: '#F9F8F6'  }}>

        <aside 
          className="d-none d-lg-flex flex-column bg-white border-end shadow-sm" 
          style={{ 
            width: '300px', 
            minWidth: '300px', 
            zIndex: 1020, 
            transform: 'scale(0.85)', 
            height: '117.6%', 
            transformOrigin: 'top left' 
          }}
        >
          <div className="p-3 border-bottom text-center">
            <img 
              src={require('../assets/img/logolight135x255.png')}
              alt="Quercus Oak Logo" 
              className="img-fluid d-block mx-auto mb-2" 
              style={{ maxHeight: '55px', width: 'auto' }} 
            />
            <h5 className="fw-bold mb-0" style={{ color: 'var(--primary)' }}>
              Quercus Oak Hospitality Private Limited
            </h5>
            <small className="text-muted text-uppercase fw-bold" style={{ fontSize: '9px', letterSpacing: '2px' }}>
              Administrator Panel
            </small>
          </div>

          <div className="px-3 py-1 d-flex flex-column gap-0.5">
            { adminData?.permission?.includes("dashboard")  && <NavItem id="dashboard" icon={<FiHome />} label="Overview" /> }
            { adminData?.permission?.includes("properties")  && <NavItem id="properties" icon={<FiList />} label="Properties" /> }
            { adminData?.permission?.includes("configuration")  && <NavItem id="configuration" icon={<FiSettings />} label="Website Data" /> }
            { adminData?.permission?.includes("locations")  && <NavItem id="locations" icon={<FiMap />} label="Destinations" /> }
            { adminData?.permission?.includes("enquiries")  && <NavItem id="enquiries" icon={<FaPhone />} label="Booking Enquiries" /> }
            { adminData?.permission?.includes("queries")  && <NavItem id="queries" icon={<FaQuestion />} label="Guest Queries" /> }
            { adminData?.permission?.includes("newsletter")  && <NavItem id="newsletter" icon={<FaNewspaper />} label="Newsletter" /> }
            {adminData?.userType === 'developer' && <NavItem id="error" icon={<FaCross />} label="Error" />}
            <NavItem id="adminSettings" icon={<FaCog />} label="Admin Settings" />
          </div>

          <div className="p-3 border-top">
            <button 
              onClick={(e) => handleLogout(e)} 
              className="btn btn-outline-primary w-100 rounded-pill d-flex align-items-center justify-content-center gap-2 logout-btn py-1"
            >
              <FiLogOut /> Logout
            </button>
          </div>
        </aside>
        <AnimatePresence>
          {isMobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={toggleMenu}
                className="position-fixed vh-100 vw-100 shadow-lg d-lg-none"
                style={{
                  backgroundColor: 'rgba(0, 0, 0, 0.5)',
                  zIndex: 1040,
                  top: 0,
                  left: 0,
                }}
              />

              <motion.aside
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="position-fixed vh-100 bg-white shadow-lg d-lg-none d-flex flex-column"
                style={{ width: '280px', zIndex: 1050, top: 0, left: 0 }}
              >
                <div className="p-3 border-bottom d-flex justify-content-between align-items-center flex-shrink-0">
                  <div className="d-flex align-items-center gap-2">
                    <img
                      src={require('../assets/img/logolight135x255.png')}
                      alt="Quercus Oak Logo"
                      style={{ maxHeight: '35px', width: 'auto' }}
                    />
                    <span
                      className="fw-bold small mb-0"
                      style={{ color: 'var(--primary)' }}
                    >
                      Quercus Oak Hospitality Private Limited
                   
                    </span>
                  </div>

                  <button
                    className="btn btn-sm btn-light rounded-circle p-1 d-flex align-items-center justify-content-center"
                    onClick={toggleMenu}
                  >
                    <FiX size={20} />
                  </button>
                </div>
                <div
                  className="flex-grow-1 px-3 py-2 overflow-y-auto d-flex flex-column gap-0.5"
                  style={{ scrollbarWidth: 'thin' }}
                >

                  { adminData?.permission?.includes("dashboard")  && <NavItem id="dashboard" icon={<FiHome />} label="Overview" onClick={toggleMenu}/> }
                  { adminData?.permission?.includes("properties")  && <NavItem id="properties" icon={<FiList />} label="Properties" onClick={toggleMenu}/> }
                  { adminData?.permission?.includes("configuration")  && <NavItem id="configuration" icon={<FiSettings />} label="Website Data" onClick={toggleMenu}/> }
                  { adminData?.permission?.includes("locations")  && <NavItem id="locations" icon={<FiMap />} label="Destinations" onClick={toggleMenu}/> }
                  { adminData?.permission?.includes("enquiries")  && <NavItem id="enquiries" icon={<FaPhone />} label="Booking Enquiries" onClick={toggleMenu}/> }
                  { adminData?.permission?.includes("queries")  && <NavItem id="queries" icon={<FaQuestion />} label="Guest Queries" onClick={toggleMenu}/> }
                  { adminData?.permission?.includes("newsletter")  && <NavItem id="newsletter" icon={<FaNewspaper />} label="Newsletter" onClick={toggleMenu}/> }
                  {adminData?.userType === 'developer' && <NavItem id="error" icon={<FaCross />} label="Error" onClick={toggleMenu}/>}
                  <NavItem id="adminSettings" icon={<FaCog />} label="Admin Settings" onClick={toggleMenu}/>

                </div>

                <div className="p-3 border-top flex-shrink-0 bg-white">
                  <button
                    onClick={(e) => {
                      toggleMenu();
                      handleLogout(e);
                    }}
                    className="btn btn-outline-primary w-100 rounded-pill d-flex align-items-center justify-content-center gap-2 py-1"
                    style={{ fontSize: '0.875rem' }}
                  >
                    <FiLogOut /> Logout
                  </button>
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        <div className="flex-grow-1 d-flex flex-column overflow-hidden">
          <header 
            className="navbar bg-white border-bottom px-4 py-2 shadow-sm fixed-top mt-0 w-100" 
            style={{ zIndex: 100, height: '90px'}}
          >
            <div className="container-fluid p-0 d-flex align-items-center">
              <button className="btn d-lg-none border-0 p-0 me-3" onClick={toggleMenu} style={{ color: 'var(--primary)' }}>
                <FiMenu size={28} />
              </button>

              <div className="ms-auto d-flex align-items-center gap-3">
                <div className="text-end d-none d-sm-block me-2 border-end pe-3 border-secondary-subtle">
                  <p className="mb-0 fw-bold small text-dark lh-1"style={{ fontSize: '20px' }}>{adminData?.firstName} {adminData.lastName}</p>
                  <p className="mb-0 text-muted small mt-1" style={{ fontSize: '15px' }}>{adminData.email}</p>
                </div>
                
                <div className="d-flex align-items-center gap-2">
                  <div 
                    className="rounded-circle d-flex align-items-center justify-content-center text-white shadow-sm gap-5"
                    style={{ width: '50px', height: '50px', backgroundColor: adminData?.profilePic ? 'transparent' : 'var(--primary)' }}
                  > 
                  {
                    adminData?.profilePic ?
                    
                      <img
                        src={adminData?.profilePic}
                        alt={adminData?.firstName}
                        className="rounded-circle border flex-shrink-0"
                        style={{ width: 50, height: 50, objectFit: "cover" }}
                      />

                    :

                    <FiUser size={22} />


                  }
                  </div>
                </div>
              </div>
            </div>
          </header>
          

          <main className="flex-grow-1 overflow-auto p-3 p-md-4 p-lg-5"  style={{marginTop: '5rem'}}>
            <div className="container-fluid p-0">
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">


                <div className="d-flex flex-wrap justify-content-between align-items-center w-100 mb-4 border-bottom pb-4 mt-2">

                  <div className="flex-grow-1">
                    <h2 className="h3 fw-bold mb-0 text-uppercase" style={{ letterSpacing: '1px',fontSize: "20px" }}>
                      {activeMenuItem !== 'dashboard' ? activeMenuItem === "adminSettings" ?  'ADMIN SETTINGS':  activeMenuItem : "Overview"}
                    </h2>
                    <p className="text-muted small mb-0 d-none d-md-block">
                    {  activeMenuItem === "dashboard" ?
                          ""
                          : activeMenuItem === "properties" ?
                            "Manage Property Details"
                          : activeMenuItem === "configuration" ?
                            "Manage Website Details"
                          : activeMenuItem === "locations" ?
                            "Manage Portfolio Locations"
                          : activeMenuItem === "enquiries" ?
                            "Manage Guest Enquires"
                          : activeMenuItem === "newsletter" ?
                            "Manage NewsLetter Subscriptions"
                          : activeMenuItem === "error" ?
                            "Manage Issues"
                          : activeMenuItem === "queries" ?
                            "Manage Queries" 
                          : activeMenuItem === "adminSettings" ?
                            "Manage Admins" 
                            :
                            "Manage Portfolio Details"
                      
                    }</p>
                  </div>

          
                  {activeMenuItem === "properties" && (

                    <div className="ms-auto pt-2 pt-md-0">
                      <button 
                        onClick={(e) => {handleAddProperty(e)}}
                        className="btn btn-warning px-4 py-2 rounded-pill shadow-sm fw-bold d-flex align-items-center gap-2 border-0"
                        style={{ backgroundColor: 'var(--primary)', color: '#fff' }}
                      >
                        <FiPlus size={20} /> 
                        <span className="d-none d-sm-inline">ADD PROPERTY</span>
                        <span className="d-inline d-sm-none">ADD</span>
                      </button>
                    </div>

                  )}

                  {activeMenuItem === "locations" && (

                    <div className="ms-auto pt-2 pt-md-0">
                      <button 
                        onClick={(e) => handleLocationEditAdd(e ,'add',null)}
                        className="btn btn-warning px-4 py-2 rounded-pill shadow-sm fw-bold d-flex align-items-center gap-2 border-0"
                        style={{ backgroundColor: 'var(--primary)', color: '#fff' }}
                      >
                        <FiPlus size={20} /> 
                        <span className="d-none d-sm-inline">ADD LOCATION</span>
                        <span className="d-inline d-sm-none">ADD</span>
                      </button>
                    </div>

                  )}

                </div>

              </div>

              {activeMenuItem !== 'newsletter' && activeMenuItem !== 'error' && activeMenuItem !== 'locations'&& activeMenuItem !== 'adminSettings' &&(

              <div className="row g-4">
                <div className="col-12">
                  <div className="card border-0 shadow-sm rounded-4 p-5 text-center bg-white">
                    <h5 className="text-muted">Content for {activeMenuItem} will appear here</h5>
                  </div>
                </div>
              </div>
              )}

              { activeMenuItem === 'locations' && (
                <div className="row g-4">
                  <div className="col-12">
                    <div className="card border-0 shadow-sm rounded-4 bg-white p-4">
                      
                      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
                        <div>
                          <p className="text-muted mb-0 small d-flex align-items-center gap-4">
                            <span>
                              Total Locations: <span className="fw-semibold text-dark">{totalLocationCount}</span>
                            </span>
                            <span>
                              Live: <span className="fw-semibold text-dark">{totalLiveLocationCount}</span>
                            </span>
                            <span>
                              Upcomming: <span className="fw-semibold text-dark">{totalUpcommingLocationCount}</span>
                            </span>
                          </p>
                   
                        </div>
                      </div>
                      <div className="container-xxl py-5 padding-top-custom padding-bottom-custom" id="locations">  
                        <div className="container">
                          <div className="row g-4">
                            {locationsData.length === 0 ? (
                              <div className="col-12 text-center py-5 text-muted">
                                No Locations Found. Click &quot;Add Location&quot; to Create One.
                              </div>
                            ) : locationsData.map((loc, index) => (
                              <div key={`loc-${index}`} className="col-12 col-md-6 col-lg-4">
                                <div
                                  style={{
                                    borderRadius: 25,
                                    transition: "all 0.3s ease",
                                    cursor: "pointer",
                                    height: "100%",
                                  }}
                                  className="bg-white text-center border p-4 d-flex flex-column"
                                >
                                  <div
                                    style={{
                                      borderRadius: 25,
                                      overflow: "hidden",
                                      paddingBottom: 15,
                                      position: "relative",
                                    }}
                                  >
                                    <img
                                      src={loc.image}
                                      alt={loc.label}
                                      style={{ width: "100%", height: 200, objectFit: "cover" }}
                                    />

                                    <div
                                      style={{
                                        position: "absolute",
                                        top: 12,
                                        right: 12,
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 8,
                                        zIndex: 2,
                                      }}
                                    >
                                      <div
                                        title={loc?.show ? "Visible" : "Hidden"}
                                        onClick={(e) => handleToggleVisibility(e, loc)}
                                        style={{
                                          width: 44,
                                          height: 24,
                                          borderRadius: 12,
                                          padding: 2,
                                          display: "flex",
                                          alignItems: "center",
                                          cursor: "pointer",
                                          boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                                          transition: "all 0.25s ease",
                                          backgroundColor: loc?.show ? "#16a34a" : "transparent",
                                          border: loc?.show ? "2px solid #16a34a" : "2px solid rgba(255, 255, 255, 0.85)",
                                          boxSizing: "border-box",
                                        }}
                                      >
                                        <div
                                          style={{
                                            width: 16,
                                            height: 16,
                                            backgroundColor: "#ffffff",
                                            borderRadius: "50%",
                                            boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
                                            transform: loc?.show ? "translateX(20px)" : "translateX(0px)",
                                            transition: "transform 0.25s ease",
                                          }}
                                        />
                                      </div>

                                      <button
                                        type="button"
                                        title="Edit Location"
                                        onClick={(e) => handleLocationEditAdd(e,'edit', loc)}
                                        style={{
                                          width: 32,
                                          height: 32,
                                          borderRadius: "50%",
                                          border: "none",
                                          backgroundColor: "rgba(255, 255, 255, 0.95)",
                                          color: "#2563eb",
                                          display: "flex",
                                          alignItems: "center",
                                          justifyContent: "center",
                                          boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                                          cursor: "pointer",
                                        }}
                                      >
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                          <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
                                        </svg>
                                      </button>

                                      <button
                                        type="button"
                                        title="Delete Location"
                                        onClick={(e) => handleDeleteLocation(e, loc)}
                                        style={{
                                          width: 32,
                                          height: 32,
                                          borderRadius: "50%",
                                          border: "none",
                                          backgroundColor: "rgba(255, 255, 255, 0.95)",
                                          color: "#dc2626",
                                          display: "flex",
                                          alignItems: "center",
                                          justifyContent: "center",
                                          boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                                          cursor: "pointer",
                                        }}
                                      >
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                          <polyline points="3 6 5 6 21 6" />
                                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                          <line x1="10" y1="11" x2="10" y2="17" />
                                          <line x1="14" y1="11" x2="14" y2="17" />
                                        </svg>
                                      </button>
                                    </div>
          
                                    {/* Upcoming Badge */}
                                    {loc.upcomming && (
                                      <span
                                        style={{
                                          position: "absolute",
                                          top: 12,
                                          left: 12,
                                          backgroundColor: "var(--secondary)",
                                          color: "#fff",
                                          fontSize: "0.7rem",
                                          fontWeight: 600,
                                          padding: "4px 10px",
                                          borderRadius: 20,
                                          letterSpacing: "0.5px",
                                          textTransform: "uppercase",
                                          boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                                          zIndex: 1,
                                        }}
                                      >
                                        Upcoming
                                      </span>
                                    )}
                                  </div>

                                  <h5 className="mt-2 mb-0">{loc.label}</h5>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {adminData?.userType ==='developer' && activeMenuItem === 'error' && (
                <div className="row g-4">
                  <div className="col-12">
                    <div className="card border-0 shadow-sm rounded-4 bg-white p-3 w-100">
                      
                      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
                        <div>
                          <p className="text-muted mb-0 small d-flex align-items-center gap-4">
                            <span>
                              Total Errors: <span className="fw-semibold text-dark">{totalErrorCount}</span>
                            </span>
                            <span>
                              Resolved: <span className="fw-semibold text-dark">{totalResolvedErrorCount}</span>
                            </span>
                            <span>
                              Unresolved: <span className="fw-semibold text-dark">{totalUnresolvedErrorCount}</span>
                            </span>
                          </p>
                   
                        </div>
                        { totalErrorCount > 0 && totalPages > 0 && !isMobile &&
                        
                          <button
                            onClick={exportToExcelError}
                            disabled={subscribers.length === 0}
                            className="btn btn-success d-flex align-items-center gap-2 px-3 py-2 rounded-3 shadow-sm"
                          >
                            <i className="bi bi-file-earmark-excel"></i> Export to Excel
                          </button>
                        }
                      </div>
                      <div 
                        className="table-responsive w-100" 
                        style={{ 
                          maxHeight: '500px', 
                          maxWidth: '100%', 
                          overflowY: 'auto', 
                          overflowX: 'auto',
                          border: '1px solid #dee2e6',
                          borderRadius: '8px'
                        }}
                      >
                        <table 
                          className="table table-hover align-middle mb-0 text-nowrap" 
                          style={{
                            "--bs-table-hover-bg": "#e9ecef",
                            "--bs-table-hover-color": "#212529"
                          }}
                        >
                          <thead className="table-light sticky-top" style={{ zIndex: 1 }}>
                            <tr>
                              <th scope="col" style={{ width: '80px' }}>Sr. No</th>
                              <th scope="col">Error Id</th>
                              <th scope="col">TimeStamp</th>
                              <th scope="col">Login Details</th>
                              <th scope="col" style={{ minWidth: '260px' }}>Error Details</th>
                              <th scope="col" style={{ minWidth: '320px' }}>Stack Trace</th>
                              <th scope="col" className="text-end" style={{ width: '160px' }}>Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {loading ? (
                              <tr>
                                <td colSpan="7" className="text-center py-5">
                                  <div className="spinner-border text-primary" role="status"></div>
                                </td>
                              </tr>
                            ) : errors.length === 0 ? (
                              <tr>
                                <td colSpan="7" className="text-center py-5 text-muted">
                                  No Errors Found.
                                </td>
                              </tr>
                            ) : (
                              errors.map((item, index) => (
                                <tr key={item._id}>
                                  <td className="text-muted">
                                    {(currentPage - 1) * limit + (index + 1)}
                                  </td>
                                  
                                  <td className="fw-medium text-dark font-monospace" style={{ fontSize: '0.85rem' }}>
                                    {item._id}
                                  </td>
                                  
                                  <td className="text-muted" style={{ fontSize: '0.875rem' }}>
                                    {item.createdAt
                                      ? new Date(item.createdAt).toLocaleString('en-GB', {
                                          day: '2-digit',
                                          month: 'short',
                                          year: 'numeric',
                                          hour: '2-digit',
                                          minute: '2-digit',
                                          hour12: true
                                        })
                                      : '—'}
                                  </td>
                                  
                                  <td className="fw" style={{ fontSize: '0.875rem' }}>
                                    {item?.errorDetails?.loginDetails ? 
                                        `${item.errorDetails.loginDetails?.firstName} ${item.errorDetails.loginDetails?.lastName} ( Id : ${item.errorDetails.loginDetails?._id} )`
                                      : 'N/A'}
                                  </td>

                                  {/* Scrollable Error Text Box */}
                                  <td style={{ maxWidth: '280px', whiteSpace: 'normal' }}>
                                    <div 
                                      className="text-danger fw-semibold"
                                      style={{ 
                                        maxHeight: '80px', 
                                        overflowY: 'auto', 
                                        fontSize: '0.85rem',
                                        lineHeight: '1.4' 
                                      }}
                                    >
                                      {item?.errorDetails?.details?.error?.trim() || 'N/A'}
                                    </div>
                                  </td>

                                  {/* Scrollable Component Stack Trace Box */}
                                  <td style={{ maxWidth: '350px', whiteSpace: 'normal' }}>
                                    <pre 
                                      className="bg-light p-2 rounded mb-0 text-secondary"
                                      style={{ 
                                        maxHeight: '90px', 
                                        overflowY: 'auto', 
                                        fontSize: '0.75rem',
                                        whiteSpace: 'pre-wrap',
                                        wordBreak: 'break-word'
                                      }}
                                    >
                                      {item?.errorDetails?.details?.errorInfo?.componentStack?.trim() || 'N/A'}
                                    </pre>
                                  </td>

                                  <td className="text-start">
                                    {item.resloved ? (
                                   <span 
                                        className="badge rounded-pill px-3 py-2 d-inline-flex align-items-center"
                                        style={{
                                          backgroundColor: "rgba(25, 135, 84, 0.12)",
                                          color: "#198754",
                                          border: "1px solid rgba(25, 135, 84, 0.3)",
                                          fontSize: "0.825rem",
                                          fontWeight: 600
                                        }}
                                      >
                                        <i className="bi bi-check-circle me-1" style={{ fontSize: "0.85rem" }}></i> Resolved
                                      </span>
                                    ) : (

                                      <button
                                        onClick={() => handleResolve(item._id)}
                                        className="btn btn-sm d-inline-flex align-items-center gap-1 px-3 py-1 rounded-pill border-0 text-danger"
                                        style={{
                                          backgroundColor: "rgba(220, 53, 69, 0.08)",
                                          fontSize: "0.825rem",
                                          fontWeight: 500,
                                          transition: "all 0.2s ease-in-out"
                                        }}
                                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(220, 53, 69, 0.16)")}
                                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(220, 53, 69, 0.08)")}
                                        title="Mark error as resolved"
                                      >
                                        <i className="bi bi-check2-circle"></i>
                                        <span>Mark as Resolved</span>
                                      </button>
                                    )}
                                  </td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeMenuItem === 'newsletter' && (
                <div className="row g-4">
                  <div className="col-12">
                    <div className="card border-0 shadow-sm rounded-4 bg-white p-4">
                      
                      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
                        <div>
                          <p className="text-muted mb-0 small">
                            Total Subscribers: <span className="fw-semibold text-dark">{totalCount}</span>
                          </p>
                        </div>
                        { totalCount > 0 && totalPages > 0 && !isMobile &&
                        
                          <button
                            onClick={exportToExcelNewsletter}
                            disabled={subscribers.length === 0}
                            className="btn btn-success d-flex align-items-center gap-2 px-3 py-2 rounded-3 shadow-sm"
                          >
                            <i className="bi bi-file-earmark-excel"></i> Export to Excel
                          </button>
                        }
                      </div>

                      {/* Table View */}
                      <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0" 
                          style={{
                            "--bs-table-hover-bg": "#e9ecef",
                            "--bs-table-hover-color": "#212529"
                          }}>
                          <thead className="table-light">
                            <tr>
                              <th scope="col" style={{ width: '80px' }}>Sr. No</th>
                              <th scope="col">Email Address</th>
                              <th scope="col">Subscribed On</th>
                              <th scope="col" className="text-end" style={{ width: '120px' }}>Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {loading ? (
                              <tr>
                                <td colSpan="4" className="text-center py-5">
                                  <div className="spinner-border text-primary" role="status"></div>
                                </td>
                              </tr>
                            ) : subscribers.length === 0 ? (
                              <tr>
                                <td colSpan="4" className="text-center py-5 text-muted">
                                  No Subscribers Found.
                                </td>
                              </tr>
                            ) : (
                              subscribers.map((item, index) => (
                                <tr key={item._id}>
                                  <td className="text-muted">
                                    {(currentPage - 1) * limit + (index + 1)}
                                  </td>
                                  <td className="fw-medium text-dark">{item.email}</td>
                                  <td className="text-muted">
                                    {item.createdAt
                                      ? new Date(item.createdAt).toLocaleString('en-GB', {
                                          day: '2-digit',
                                          month: 'short',
                                          year: 'numeric',
                                          hour: '2-digit',
                                          minute: '2-digit',
                                          hour12: true
                                        })
                                      : '—'}
                                  </td>
                                  <td className="text-end">
                                   <button
                                    onClick={() => handleDelete(item._id)}
                                    className="btn btn-sm d-inline-flex align-items-center gap-1 px-3 py-1 rounded-pill border-0 text-danger"
                                    style={{
                                      backgroundColor: "rgba(220, 53, 69, 0.08)",
                                      fontSize: "0.825rem",
                                      fontWeight: 500,
                                      transition: "all 0.2s ease-in-out"
                                    }}
                                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(220, 53, 69, 0.16)")}
                                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(220, 53, 69, 0.08)")}
                                    title="Delete subscriber"
                                  >
                                    <i className="bi bi-trash"></i>
                                    <span>Delete</span>
                                  </button>
                                  </td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeMenuItem === 'adminSettings' && (
                <div className="row g-4" style={{ minWidth: 0 }}>
                  <div className="col-12" style={{ minWidth: 0 }}>
                    <div className="card border-0 shadow-sm rounded-4 bg-white p-4 w-100">
                      
                      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
                        <div>
                          <p className="text-muted mb-0 small d-flex align-items-center gap-4">
                            <span>
                              Total Team: <span className="fw-semibold text-dark">{totalAdminCount}</span>
                            </span>
                            <span>
                              Active:{" "}
                              <span className="fw-semibold text-success">
                                {totalAdminActiveCount}
                              </span>
                            </span>
                            <span>
                              Inactive:{" "}
                              <span className="fw-semibold text-secondary">
                                {totalAdminInactiveCount}
                              </span>
                            </span>
                          </p>
                        </div> 
                        {
                           adminData.permission.includes("addAdmin") && 

                          <button
                            type="button"
                            onClick={handleOpenAdd}
                            className="btn btn-primary d-flex align-items-center gap-2 px-3 py-2 rounded-3 shadow-sm"
                          >
                            <i className="bi bi-person-plus-fill"></i>
                            <span>Add Team Member</span>
                          </button>
                        }

                      </div>

                      <div className="row g-4">
                        { adminsList.length === 0 ? (
                          <div className="col-12 text-center py-5 text-muted">
                            No Team Members Found. Click &quot;Add Team Member&quot; to Create One.
                          </div>
                        ) : (
                          [...adminsList]
                          .sort((a, b) => {
                            const currentId = adminData?._id || adminData?.id;
                            const aIsCurrent = (a._id || a.id) === currentId;
                            const bIsCurrent = (b._id || b.id) === currentId;

                            if (aIsCurrent && !bIsCurrent) return -1;
                            if (!aIsCurrent && bIsCurrent) return 1;
                            return 0;
                          })
                          .map((item) => {
                            const currentUserId = adminData?._id || adminData?.id;
                            const isCurrentUser = (item?._id || item?.id) === currentUserId;
                          
                            return(
                              <div key={item._id} className="col-12 col-md-6 col-lg-4">
                                <div
                                  className={`bg-white border rounded-4 p-4 d-flex flex-column justify-content-between h-100 shadow-sm ${isCurrentUser
                                      ? "border border-3 border-primary bg-primary bg-opacity-10"
                                      : "bg-white border"
                                  }`}
                                  style={{ transition: "all 0.25s ease-in-out", borderRadius: "1.25rem"}}
                                >
                                  <div>
                                    <div className="d-flex justify-content-between align-items-start mb-3">
                                      <div className="d-flex align-items-center gap-3" style={{ minWidth: 0, flex: 1 }}>
                                        <img
                                          src={item?.profilePic}
                                          alt={item.firstName}
                                          className="rounded-circle border flex-shrink-0"
                                          style={{ width: 48, height: 48, objectFit: "cover" }}
                                        />
                                        <div style={{ minWidth: 0, flex: 1 }}>
                                          <h6
                                            className="fw-bold text-dark mb-1"
                                            title={`${item.firstName} ${item.lastName}`}
                                            style={{
                                              display: "-webkit-box",
                                              WebkitLineClamp: 2,
                                              WebkitBoxOrient: "vertical",
                                              overflow: "hidden",
                                              textOverflow: "ellipsis",
                                              lineHeight: "1.25rem",
                                              minHeight: "2.5rem", 
                                              maxWidth: "calc(100% - 3ch)",
                                              wordBreak: "break-word",
                                            }}
                                          >
                                            {item.firstName} {item.lastName}
                                          </h6>

                                          <span
                                            className="badge rounded-pill px-2 py-1.5 small fw-semibold text-capitalize"
                                            style={{
                                              backgroundColor:
                                                item.userType === "developer"
                                                  ? "rgba(111, 66, 193, 0.12)"
                                                  : item.userType === "admin"
                                                  ? "rgba(13, 110, 253, 0.12)"
                                                  : "rgba(108, 117, 125, 0.12)",
                                              color:
                                                item.userType === "developer"
                                                  ? "#6f42c1"
                                                  : item.userType === "admin"
                                                  ? "#0d6efd"
                                                  : "#6c757d",
                                              fontSize: "0.72rem",
                                            }}
                                          >
                                            {item.userType}
                                          </span>

                                          {(item?._id || item?.id) === (adminData?._id || adminData?.id) && (
                                            <span
                                              className="badge rounded-pill px-2 py-1.5 small fw-semibold text-capitalize ms-2"
                                              style={{
                                                backgroundColor: "var(--primary)",
                                                color: "#ffffff",
                                                fontSize: "0.72rem",
                                              }}
                                            >
                                              You
                                            </span>
                                          )}
                                         
                                        </div>
                                      </div>
                              
                                      {(() => {
                                        const hasUpdatePermission = adminData?.permission?.includes("updateAdmin");
                                        const canEdit = hasUpdatePermission || isCurrentUser;
                                        const canDelete = hasUpdatePermission && !isCurrentUser;

                                        if (!canEdit && !canDelete) return null;

                                        return (
                                          <div className="d-flex align-items-center gap-1">
                                            {canEdit && (
                                              <button
                                                type="button"
                                                title={isCurrentUser ? "Edit Your Profile" : "Edit User"}
                                                onClick={() => handleOpenEdit(item)}
                                                className="btn btn-sm btn-light rounded-circle text-primary shadow-sm d-flex align-items-center justify-content-center"
                                                style={{ width: 32, height: 32 }}
                                              >
                                                <svg
                                                  width="14"
                                                  height="14"
                                                  viewBox="0 0 24 24"
                                                  fill="none"
                                                  stroke="currentColor"
                                                  strokeWidth="2"
                                                  strokeLinecap="round"
                                                  strokeLinejoin="round"
                                                >
                                                  <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
                                                </svg>
                                              </button>
                                            )}

                                            {canDelete && (
                                              <button
                                                type="button"
                                                title="Delete User"
                                                onClick={() => handleDeleteAdmin(item._id)}
                                                className="btn btn-sm btn-light rounded-circle text-danger shadow-sm d-flex align-items-center justify-content-center"
                                                style={{ width: 32, height: 32 }}
                                              >
                                                <svg
                                                  width="14"
                                                  height="14"
                                                  viewBox="0 0 24 24"
                                                  fill="none"
                                                  stroke="currentColor"
                                                  strokeWidth="2"
                                                  strokeLinecap="round"
                                                  strokeLinejoin="round"
                                                >
                                                  <polyline points="3 6 5 6 21 6" />
                                                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                                </svg>
                                              </button>
                                            )}
                                          </div>
                                        );
                                      })()}
                                    </div>

                                    <div className="small text-muted mb-3">
                                      <div className="text-truncate mb-1">
                                        <i className="bi bi-envelope me-2"></i>
                                        <span>{item.email}</span>
                                      </div>
                                      <div>
                                        <i className="bi bi-telephone me-2"></i>
                                        <span>{item.countryCode} {item.phone || 'N/A'}</span>
                                      </div>
                                    </div>

                                    <div className="mb-2">
                                      <span className="text-muted d-block small mb-1" style={{ fontSize: "0.75rem" }}>
                                        Permissions:
                                      </span>
                                      <div
                                        className="d-flex flex-wrap gap-1 align-items-center"
                                        style={{ minHeight: "1.75rem" }} 
                                      >
                                        {item.permission && item.permission.length > 0 ? (
                                          item.permission.map((perm, pIdx) => (
                                            <span
                                              key={pIdx}
                                              className="badge bg-light text-secondary border small px-2 py-1 rounded-2 text-capitalize"
                                              style={{ fontSize: "0.68rem", fontWeight: 500 }}
                                            >
                                              {perm.charAt(0).toUpperCase() + perm.slice(1)}
                                            </span>
                                          ))
                                        ) : (
                                          <span className="text-muted small" style={{ fontSize: "0.75rem" }}>
                                            None
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                  </div>

                                  <div className="pt-3 border-top d-flex justify-content-between align-items-center">
                                    {(() => {
                                      const isDeveloper = adminData?.userType === 'developer';
                                      const hasUpdatePermission = adminData?.permission?.includes("updateAdmin");
                                      const currentUserId = adminData?._id;
                                      const targetUserId = item?._id || item?.id;
                                      const isSelf = targetUserId === currentUserId;

                                      const canSeeToggle = isDeveloper || hasUpdatePermission;
                                      const isSelfDisabled = !isDeveloper && isSelf;

                                      if (!canSeeToggle) return null;

                                      return (
                                        <div className="d-flex align-items-center gap-2">
                                          <div className="form-check form-switch mb-0">
                                            <input
                                              className="form-check-input"
                                              type="checkbox"
                                              role="switch"
                                              checked={item.status === 'active'}
                                              disabled={isSelfDisabled}
                                              onChange={() => {
                                                if (!isDeveloper && !hasUpdatePermission) {
                                                  toast.error('You do not have permission to change status !!');
                                                  return;
                                                }

                                                if (!isDeveloper && isSelf) {
                                                  toast.error('You cannot disable your own account !!');
                                                  return;
                                                }

                                                handleToggleAdminStatus(item);
                                              }}
                                              style={{
                                                cursor: isSelfDisabled ? 'not-allowed' : 'pointer',
                                              }}
                                            />
                                          </div>
                                          <span
                                            className="small fw-semibold"
                                            style={{
                                              fontSize: "0.75rem",
                                              color: item.status === 'active' ? '#16a34a' : '#6c757d',
                                            }}
                                          >
                                            {item.status === 'active' ? 'Active' : 'Inactive'}
                                          </span>
                                        </div>
                                      );
                                    })()}

                                    <span className="text-muted ms-auto" style={{ fontSize: "0.75rem" }}>
                                      {item.createdAt
                                        ? new Date(item.createdAt).toLocaleDateString("en-GB", {
                                            day: "2-digit",
                                            month: "short",
                                            year: "numeric",
                                          })
                                        : "—"}
                                    </span>
                                  </div>

                                </div>
                              </div>
                            )
                          }))
                        }
                      </div>

                    </div>
                  </div>
                </div>
              )}

              {totalPages > 0 && activeMenuItem !=='dashboard' && activeMenuItem !== "configuration"  && activeMenuItem !== "adminSettings" && (
                <div className="d-flex justify-content-between align-items-center mt-4 pt-3 border-top flex-wrap gap-3">
                  <div className="d-flex align-items-center gap-3 flex-wrap">
                    <span className="small text-muted fw-medium">
                      Showing page <span className="text-dark fw-semibold">{currentPage}</span> of{" "}
                      <span className="text-dark fw-semibold">{totalPages}</span>
                    </span>

                    <div className="d-inline-flex align-items-center gap-2">
                      <label htmlFor="limitSelect" className="small text-muted fw-medium mb-0 text-nowrap">
                        Rows per page:
                      </label>
                      <select
                        id="limitSelect"
                        className="form-select form-select-sm shadow-none"
                        style={{ width: "75px", cursor: "pointer", fontSize: "0.825rem" }}
                        value={limit}
                        disabled={loading}
                        onChange={(e) => {
                          setLimit(Number(e.target.value));
                          setCurrentPage(1); 
                        }}
                      >
                        <option value={10}>10</option>
                        <option value={25}>25</option>
                        <option value={50}>50</option>
                        <option value={100}>100</option>
                      </select>
                    </div>
                  </div>

                  <div className="d-flex align-items-center gap-1">
                    <button
                      type="button"
                      className="btn btn-sm px-3 py-1.5 rounded-pill border bg-white text-primary shadow-sm"
                      style={{
                        fontSize: "0.825rem",
                        fontWeight: 500,
                        transition: "all 0.15s ease-in-out"
                      }}
                      onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                      disabled={currentPage === 1 || loading}
                    >
                      <i className="bi bi-chevron-left me-1" style={{ fontSize: "0.75rem" }}></i>
                      Previous
                    </button>
                     <div className="d-flex align-items-center gap-1 mx-1">
                      {Array.from({ length: totalPages }, (_, i) => i + 1)
                        .slice(Math.max(0, currentPage - 3), Math.min(totalPages, currentPage + 2))
                        .map((pageNum) => {
                          const isActive = currentPage === pageNum;
                          return (
                            <button
                              key={pageNum}
                              type="button"
                              className="btn btn-sm d-inline-flex align-items-center justify-content-center rounded-circle border-0"
                              style={{
                                width: "32px",
                                height: "32px",
                                fontSize: "0.825rem",
                                fontWeight: isActive ? 600 : 500,
                                backgroundColor: isActive ? "var(--primary, #0d6efd)" : "transparent",
                                color: isActive ? "#ffffff" : "#495057",
                                transition: "all 0.15s ease-in-out"
                              }}
                              onMouseEnter={(e) => {
                                if (!isActive) e.currentTarget.style.backgroundColor = "rgba(0, 0, 0, 0.05)";
                              }}
                              onMouseLeave={(e) => {
                                if (!isActive) e.currentTarget.style.backgroundColor = "transparent";
                              }}
                              onClick={() => setCurrentPage(pageNum)}
                              disabled={loading}
                            >
                              {pageNum}
                            </button>
                          );
                        })}
                    </div>

                    <button
                      type="button"
                      className="btn btn-sm px-3 py-1.5 rounded-pill border bg-white text-primary shadow-sm"
                      style={{
                        fontSize: "0.825rem",
                        fontWeight: 500,
                        transition: "all 0.15s ease-in-out"
                      }}
                      onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                      disabled={currentPage === totalPages || loading}
                    >
                      Next
                      <i className="bi bi-chevron-right ms-1" style={{ fontSize: "0.75rem" }}></i>
                    </button>
                  </div>
                </div>
              )}

            </div>
          </main>
        </div>

        {isLocationModalOpen && (
          <>
            <div
              className="modal-backdrop fade show"
              style={{ zIndex: 1050, backgroundColor: "rgba(0, 0, 0, 0.65)" }}
              onClick={() => setIsLocationModalOpen(false)}
            />

            <div
              className="modal fade show d-block"
              tabIndex="-1"
              role="dialog"
              style={{ zIndex: 1055 }}
            >
              <div className="modal-dialog modal-lg modal-dialog-centered">
                <div
                  className="modal-content border-0 shadow-lg"
                  style={{ borderRadius: 28, overflow: "hidden", paddingTop : 5 }}
                >
                  <div className="modal-header border-0 px-4 pt-4 pb-2 bg-white d-flex justify-content-between align-items-center">
                    <div>
                      <span
                        className="section-title bg-white text-primary px-3 py-1 rounded-pill small fw-semibold text-uppercase border"
                        style={{ letterSpacing: "1px" }}
                      >
                        {locationAddType === "edit" ? "Edit" : "New"}
                      </span>
                      <h3 className="modal-title mt-2 fw-bold text-dark mb-0">
                        {locationAddType === "edit"
                          ? "Update Location"
                          : "Add New Location"}
                      </h3>
                    </div>
                    <button
                      type="button"
                      className="btn-close shadow-none p-2"
                      aria-label="Close"
                      onClick={() => {
                        setIsLocationModalOpen(false)
                        setLocationAddType('add')
                        setLocationAddData(initialLocationData)
                      }}
                    />
                  </div>

                  <form onSubmit={handleSubmitLocation}>
                    <div className="modal-body p-4 bg-light">
                      <div className="row g-3">
                        <div className="col-12">
                          <label className="form-label small fw-bold text-muted">
                            Location Name
                          </label>
                          <input
                            type="text"
                            required
                            className="form-control rounded-pill px-3 shadow-none border"
                            placeholder="e.g. Mussoorie"
                            value={locationAddData.label}
                            onChange={(e) =>
                              handleLocationInputChange("label", e.target.value)
                            }
                          />
                        </div>

                      <div className="col-12">
                        <label className="form-label small fw-bold text-muted mb-2">
                          Location Image
                        </label>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/png, image/jpeg, image/avif, .jpg, .jpeg, .png, .avif"
                          className="d-none"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;

                            const MAX_FILE_SIZE = 5 * 1024 * 1024;
                            if (file.size > MAX_FILE_SIZE) {
                              toast.error("File is too large! Please upload an image smaller than 5 MB.");
                              e.target.value = ""; 
                              return;
                            }

                            const allowedTypes = ["image/png", "image/jpeg", "image/jpg", "image/avif"];
                            const fileExtension = file.name.split(".").pop().toLowerCase();
                            const allowedExtensions = ["png", "jpg", "jpeg",'avif'];

                            if (!allowedTypes.includes(file.type) && !allowedExtensions.includes(fileExtension)) {
                              toast.error("Only PNG, JPEG, AVIF and JPG images are allowed.");
                              e.target.value = ""; 
                              return;
                            }

                            const reader = new FileReader();
                            const previewUrl = URL.createObjectURL(file);
                            reader.onloadend = () => {
                              const base64String = reader.result;
                              setImageFile(base64String);
                              handleLocationInputChange("image", previewUrl);
                            };

                            reader.readAsDataURL(file); 
                                                      
                          }}
                        />

                        {locationAddData.image ? (
                          <div
                            style={{
                              position: "relative",
                              borderRadius: 18,
                              overflow: "hidden",
                              height: 180,
                              width: "100%",
                              border: "1px solid #e2e8f0",
                              backgroundColor: "#1e293b",
                            }}
                          >
                            <img
                              src={locationAddData.image}
                              alt="Current Location Preview"
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />

                            <div
                              style={{
                                position: "absolute",
                                top: 10,
                                right: 10,
                                display: "flex",
                                gap: 8,
                                zIndex: 3,
                              }}
                            >
                              <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="btn btn-sm btn-light shadow-sm rounded-pill px-3 py-1 fw-semibold small d-flex align-items-center gap-1"
                                style={{ fontSize: "0.75rem" }}
                              >
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                  <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
                                </svg>
                                Change
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  handleLocationInputChange("image", "");
                                  if (fileInputRef.current) fileInputRef.current.value = "";
                                }}
                                className="btn btn-sm btn-danger shadow-sm rounded-circle d-flex align-items-center justify-content-center p-1"
                                style={{ width: 28, height: 28 }}
                              >
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                  <line x1="18" y1="6" x2="6" y2="18" />
                                  <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                              </button>
                            </div>

                            <span
                              style={{
                                position: "absolute",
                                bottom: 10,
                                left: 12,
                                backgroundColor: "rgba(0, 0, 0, 0.65)",
                                color: "#fff",
                                fontSize: "0.7rem",
                                padding: "3px 8px",
                                borderRadius: 6,
                                backdropFilter: "blur(4px)",
                              }}
                            >
                              Current Uploaded Image
                            </span>
                          </div>
                        ) : (
                          <div
                            onClick={() => fileInputRef.current?.click()}
                            style={{
                              border: "2px dashed #cbd5e1",
                              borderRadius: 18,
                              padding: "28px 16px",
                              textAlign: "center",
                              backgroundColor: "#ffffff",
                              cursor: "pointer",
                              transition: "all 0.2s ease",
                            }}
                            onMouseEnter={(e) =>
                              (e.currentTarget.style.borderColor = "var(--bs-primary, #0d6efd)")
                            }
                            onMouseLeave={(e) =>
                              (e.currentTarget.style.borderColor = "#cbd5e1")
                            }
                          >
                            <div className="d-flex flex-column align-items-center justify-content-center">
                              <div
                                className="rounded-circle bg-light shadow-sm p-3 mb-2 d-flex align-items-center justify-content-center"
                                style={{ width: 48, height: 48 }}
                              >
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2">
                                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                  <polyline points="17 8 12 3 7 8" />
                                  <line x1="12" y1="3" x2="12" y2="15" />
                                </svg>
                              </div>
                              <p className="mb-1 small fw-bold text-dark">
                                Click to select image
                              </p>
                              <span className="small text-muted" style={{ fontSize: "0.75rem" }}>
                                JPG, PNG, or AVIF (Max 5MB)
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
      

                        <div className="col-12 d-flex flex-wrap gap-4 pt-2">
                
                          <div 
                            className="d-flex align-items-center"
                            style={{ 
                              display: "flex", 
                              alignItems: "center", 
                              gap: "7px" 
                            }}
                          >
                           <div className="form-check form-switch d-flex align-items-center">  
                              <input
                                className="form-check-input"
                                type="checkbox"
                                role="switch"
                                id="showSwitch"
                                checked={!!locationAddData.upcomming}
                                onChange={(e) =>
                                  handleLocationInputChange("upcomming", e.target.checked)
                                }
                              />

                            </div>
                            <label
                              className="small fw-bold text-dark mb-0 user-select-none"
                              htmlFor="showSwitch"
                              style={{ 
                                cursor: "pointer", 
                                margin: 0,

                                whiteSpace: "nowrap" 
                              }}
                            >
                              Mark as Upcomming
                            </label>
                          </div>   

                          <div 
                            className="d-flex align-items-center"
                            style={{ 
                              display: "flex", 
                              alignItems: "center", 
                              gap: "7px" 
                            }}
                          >
                           <div className="form-check form-switch d-flex align-items-center">  
                              <input
                                className="form-check-input"
                                type="checkbox"
                                role="switch"
                                id="showSwitch"
                                checked={!!locationAddData.show}
                                onChange={(e) =>
                                  handleLocationInputChange("show", e.target.checked)
                                }
                              />

                            </div>
                            <label
                              className="small fw-bold text-dark mb-0 user-select-none"
                              htmlFor="showSwitch"
                              style={{ 
                                cursor: "pointer", 
                                margin: 0,

                                whiteSpace: "nowrap" 
                              }}
                            >
                              Visible on Site
                            </label>
                          </div>        
                        </div>
                      </div>
                    </div>

                    <div className="modal-footer border-0 px-4 py-3 bg-white justify-content-end gap-2">
                      <button
                        type="button"
                        className="btn btn-light px-4 py-2 rounded-pill small fw-medium text-muted"
                        onClick={() => {
                          setIsLocationModalOpen(false)
                          setLocationAddType('add')
                          setLocationAddData(initialLocationData)
                        }}
                        disabled={loading}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="btn btn-primary px-4 py-2 rounded-pill small fw-semibold"
                        disabled={loading}
                        onClick={(e) => handleSubmitLocation(e)}
                      >
                        {loading
                          ? "Saving..."
                          : locationAddType === "edit"
                          ? "Update Location"
                          : "Save Location"}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </>
        )}

        
        {isAdminModalOpen && (
          <>
            <div
              className="modal-backdrop fade show"
              style={{ zIndex: 1050, backgroundColor: "rgba(0, 0, 0, 0.65)" }}
              onClick={() => {
                setAdminModalType('add');
                setSelectedAdminId(null);
                setImageFile('');
                setImageOrgFile('');
                setAdminFormData(initialAdminFormData);
                setIsAdminModalOpen(false);
              }}
            />

            <div
              className="modal fade show d-block"
              tabIndex="-1"
              role="dialog"
              style={{ zIndex: 1055 }}
            >
              <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
                <div
                  className="modal-content border-0 shadow-lg"
                  style={{ borderRadius: 28, overflow: "hidden" }}
                >
                  <div className="modal-header border-0 px-4 pt-4 pb-2 bg-white d-flex justify-content-between align-items-center">
                    <div>
                      <span
                        className="section-title bg-white text-primary px-3 py-1 rounded-pill small fw-semibold text-uppercase border"
                        style={{ letterSpacing: "1px" }}
                      >
                        {adminModalType === "edit" ? "Edit" : "New"}
                      </span>
                      <h3 className="modal-title mt-2 fw-bold text-dark mb-0">
                        {adminModalType === "edit" ? "Update Team Member" : "Add Team Member"}
                      </h3>
                    </div>
                    <button
                      type="button"
                      className="btn-close shadow-none p-2"
                      aria-label="Close"
                      onClick={handleCloseAdmin}
                    />
                  </div>

                  <form
                  onSubmit={(e) => handleAddAdmin(e)}
                    className="d-flex flex-column"
                    style={{ minHeight: 0, overflow: "hidden" }}
                  >
                    <div
                      className="modal-body p-4 bg-light"
                      style={{ maxHeight: "calc(82vh - 140px)", overflowY: "auto" }}
                    >
                      <div className="row g-3">
                        <div className="col-12 text-center pb-2">
                          <div className="position-relative d-inline-block">
                            {adminFormData.profilePic ? (
                              <img
                                src={adminFormData.profilePic}
                                alt="Profile"
                                className="rounded-circle border shadow-sm"
                                style={{
                                  width: 96,
                                  height: 96,
                                  objectFit: "cover",
                                  backgroundColor: "#fff",
                                  display: "block",
                                }}
                              />
                            ) : (
                              <div
                                className="rounded-circle border shadow-sm d-flex align-items-center justify-content-center bg-light text-secondary"
                                style={{
                                  width: 96,
                                  height: 96,
                                  fontSize: "2.5rem",
                                }}
                              >
                                <i className="bi bi-person-fill"></i>
                              </div>
                            )}

                            <label
                              htmlFor="profilePicInput"
                              className="btn btn-sm btn-primary rounded-circle position-absolute bottom-0 end-0 shadow-sm d-flex align-items-center justify-content-center"
                              style={{ width: 32, height: 32, cursor: "pointer" }}
                              title="Upload Photo"
                            >
                              <i className="bi bi-camera-fill" style={{ fontSize: "0.85rem" }}></i>
                              <input
                                type="file"
                                id="profilePicInput"
                                accept="image/*"
                                className="d-none"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (!file) return;

                                  const MAX_FILE_SIZE = 5 * 1024 * 1024;
                                  if (file.size > MAX_FILE_SIZE) {
                                    toast.error("File is too large! Please upload an image smaller than 5 MB.");
                                    e.target.value = ""; 
                                    return;
                                  }

                                  const allowedTypes = ["image/png", "image/jpeg", "image/jpg", "image/avif"];
                                  const fileExtension = file.name.split(".").pop().toLowerCase();
                                  const allowedExtensions = ["png", "jpg", "jpeg","avif"];

                                  if (!allowedTypes.includes(file.type) && !allowedExtensions.includes(fileExtension)) {
                                    toast.error("Only PNG, JPEG, AVIF and JPG images are allowed.");
                                    e.target.value = ""; 
                                    return;
                                  }

                                  const reader = new FileReader();
                                  const previewUrl = URL.createObjectURL(file);
                                  reader.onloadend = () => {
                                    const base64String = reader.result;
                                    setImageFile(base64String);
                                    handleInputChange("profilePic", previewUrl);
                                  };

                                  reader.readAsDataURL(file); 
                                                              
                                }}

                                    
                              />
                            </label>

                            {Boolean(adminFormData?.profilePic) && (
                              <button
                                type="button"
                                className="btn btn-sm btn-danger rounded-circle position-absolute top-0 end-0 shadow-sm d-flex align-items-center justify-content-center p-0"
                                style={{ width: 24, height: 24 }}
                                title="Remove photo"
                                onClick={() => {
                                  handleInputChange("profilePic", "");
                                  setImageFile('');
                                }}
                              >
                                <i className="bi bi-x" style={{ fontSize: "1rem", lineHeight: 1 }}></i>
                              </button>
                            )}
                          </div>
                          <div className="text-muted small mt-2" style={{ fontSize: "0.75rem" }}>
                            Click Camera to Upload or Change Profile Picture
                          </div>
                        </div>

                        <div className="col-12">
                          <label className="form-label small fw-bold text-muted">First Name</label>
                          <input
                            type="text"
                            required
                            className="form-control rounded-pill px-3 shadow-none border"
                            placeholder="Enter First Name"
                            value={adminFormData.firstName}
                            onChange={(e) => handleInputChange("firstName", e.target.value)}
                          />
                        </div>

                        <div className="col-12">
                          <label className="form-label small fw-bold text-muted">Last Name</label>
                          <input
                            type="text"
                            className="form-control rounded-pill px-3 shadow-none border"
                            placeholder="Enter Last Name"
                            value={adminFormData.lastName}
                            onChange={(e) => handleInputChange("lastName", e.target.value)}
                          />
                        </div>

                        <div className="col-12">
                          <label className="form-label small fw-bold text-muted">Email Address</label>
                          <input
                            type="email"
                            required
                            className="form-control rounded-pill px-3 shadow-none border"
                            placeholder="Enter Email"
                            value={adminFormData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                          />
                        </div>

                        <div className="col-12">
                          <label className="form-label small fw-bold text-muted">Phone Number</label>
                          <input
                            type="tel"
                            className="form-control rounded-pill px-3 shadow-none border"
                            placeholder="Enter Phone No"
                            value={adminFormData.phone}
                            onChange={(e) => handleInputChange("phone", e.target.value)}
                          />
                        </div>

                        {adminModalType === "edit" && (
                          <div className="col-12 pt-1 pb-2">
                            <div className="d-flex align-items-center gap-2">
                              <div className="form-check form-switch mb-0">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  role="switch"
                                  id="changePasswordSwitch"
                                  checked={changePassword}
                                  onChange={(e) => {
                                    const enabled = e.target.checked;
                                    setChangePassword(enabled);
                                    if (!enabled) {
                                      handleInputChange("password", "");
                                      handleInputChange("confirmPassword", "");
                                    }
                                  }}
                                  style={{ cursor: "pointer" }}
                                />
                              </div>
                              <label
                                className="small fw-bold text-dark mb-0 user-select-none"
                                htmlFor="changePasswordSwitch"
                                style={{ cursor: "pointer" }}
                              >
                                Change Password
                              </label>
                            </div>
                          </div>
                        )}

                        {(adminModalType === "add" || changePassword) && (
                          <>
                            {/* Password Input */}
                            <div className="col-12">
                              <label className="form-label small fw-bold text-muted">
                                {adminModalType === "edit" ? "New Password" : "Password"}
                              </label>
                              <div className="position-relative">
                                <input
                                  type={showPassword ? "text" : "password"}
                                  required
                                  className="form-control rounded-pill ps-3 pe-5 shadow-none border"
                                  placeholder={adminModalType === "edit" ? "Enter New Password" : "Enter Password"}
                                  value={adminFormData.password || ""}
                                  onChange={(e) => handleInputChange("password", e.target.value)}
                                />
                                <button
                                  type="button"
                                  className="btn btn-link position-absolute end-0 top-50 translate-middle-y text-muted text-decoration-none shadow-none pe-3 py-0"
                                  style={{ cursor: "pointer", zIndex: 5 }}
                                  onClick={() => setShowPassword((prev) => !prev)}
                                  tabIndex="-1"
                                  title={showPassword ? "Hide password" : "Show password"}
                                >
                                  <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                                </button>
                              </div>
                            </div>

                            <div className="col-12">
                              <label className="form-label small fw-bold text-muted">
                                {adminModalType === "edit" ? "Confirm New Password" : "Confirm Password"}
                              </label>
                              <div className="position-relative">
                                <input
                                  type={showConfirmPassword ? "text" : "password"}
                                  required
                                  className="form-control rounded-pill ps-3 pe-5 shadow-none border"
                                  placeholder={adminModalType === "edit" ? "Confirm New Password" : "Confirm Password"}
                                  value={adminFormData.confirmPassword || ""}
                                  onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                                />
                                <button
                                  type="button"
                                  className="btn btn-link position-absolute end-0 top-50 translate-middle-y text-muted text-decoration-none shadow-none pe-3 py-0"
                                  style={{ cursor: "pointer", zIndex: 5 }}
                                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                                  tabIndex="-1"
                                  title={showConfirmPassword ? "Hide password" : "Show password"}
                                >
                                  <i className={`bi ${showConfirmPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                                </button>
                              </div>
                            </div>
                          </>
                        )}


                        {(() => {
                          const isSelf = adminData?._id === adminFormData?._id;
                          const isDeveloper = adminData?.userType === 'developer';

                          if (adminModalType === 'edit' && isSelf && !isDeveloper) {
                            return null;
                          }

                          return (
                            <div className="col-12">
                              <label className="form-label small fw-bold text-muted">User Type / Role</label>
                              <select
                                className="form-select rounded-pill px-3 shadow-none border"
                                value={adminFormData.userType}
                                disabled={isSelf && !isDeveloper}
                                onChange={(e) => handleInputChange("userType", e.target.value)}
                              >
                                <option value="subAdmin">Sub Admin</option>
                                {adminData?.userType !== 'subAdmin' && <option value="admin">Admin</option>}
                                {isDeveloper && <option value="developer">Developer</option>}
                              </select>
                            </div>
                          );
                        })()}



                        {(() => {
                          const isSelf = adminData?._id === adminFormData?._id;
                          const isDeveloper = adminData?.userType === 'developer';

                          if (adminModalType === 'edit' && isSelf && !isDeveloper) {
                            return null;
                          }

                          return (
                           
                          (adminFormData.userType !== 'admin' && adminFormData.userType !== 'developer')  &&

                            <div className="col-12">
                                <label className="form-label small fw-bold text-muted mb-2">
                                  Permissions
                                </label>
                                <div className="d-flex flex-wrap gap-3 p-3 bg-white border rounded-4">
                                  { ADMIN_PERMISSIONS.map((perm) => (
                                    <div key={perm} className="form-check">
                                      <input
                                        className="form-check-input"
                                        type="checkbox"
                                        id={`perm-${perm}`}
                                        checked={
                                          adminFormData.permission.includes(perm)
                                        }
                                        onChange={() => {

                                          if(adminModalType === "edit"){


                                          }
                                          else{

                                            handlePermissionToggle(perm)
                                          }

                                          // if(adminData?._id === adminFormData?._id || adminData?.userType === 'subAdmin') { 
                                              
                                          // }
                                          // else{
                                            // handlePermissionToggle(perm)
                                          // }
                                        }
                                        }
                                      />
                                      <label
                                        className="form-check-label small user-select-none"
                                        htmlFor={`perm-${perm}`}
                                        style={{ cursor: "pointer" }}
                                      >
                                        {perm.charAt(0).toUpperCase() + perm.slice(1)}
                                      </label>
                                    </div>
                                  ))}
                                </div>
                            </div>

                        
                          );
                        })()}



                        {(() => {
                          const isSelf = adminData?._id === adminFormData?._id;
                          const isDeveloper = adminData?.userType === 'developer';

                          if (adminModalType === 'edit' && isSelf && !isDeveloper) {
                            return null;
                          }

                          return (
                            <div className="col-12 pt-1">
                                  <div className="d-flex align-items-center gap-2">
                                    <div className="form-check form-switch mb-0">
                                      <input
                                        className="form-check-input"
                                        type="checkbox"
                                        role="switch"
                                        id="statusSwitch"
                                        checked={adminFormData.status === "active"}
                                        onChange={(e) =>
                                          handleInputChange("status", e.target.checked ? "active" : "inactive")
                                        }
                                      />
                                    </div>
                                    <label
                                      className="small fw-bold text-dark mb-0 user-select-none"
                                      htmlFor="statusSwitch"
                                      style={{ cursor: "pointer" }}
                                    >
                                      Active Account
                                    </label>
                                  </div>
                            </div>
                          );
                        })()}





                      </div>
                    </div>

                    {/* Sticky Footer */}
                    <div className="modal-footer border-0 px-4 py-3 bg-white justify-content-end gap-2">
                      <button
                        type="button"
                        className="btn btn-light px-4 py-2 rounded-pill small fw-medium text-muted"
                        onClick={handleCloseAdmin}
                        disabled={loading}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        onClick={handleAddAdmin}                        
                        className="btn btn-primary px-4 py-2 rounded-pill small fw-semibold"
                        disabled={loading}
                      >
                        {loading
                          ? "Saving..."
                          : adminModalType === "edit"
                          ? "Update Member"
                          : "Save Member"}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DashboardAdminPanel;