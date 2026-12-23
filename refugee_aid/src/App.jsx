import React from "react";
import { Routes, Route } from "react-router-dom";

import PublicLayout from "./layouts/PublicLayout";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Contact from "./pages/Contact";
import AidRequest from "./pages/AidRequest";
import UserDashboard from "./pages/UserDashboard";
import VolunteerDashboard from "./pages/VolunteerDashboard";
import VolunteerForm from "./pages/VolunteerForm";
import RefugeeDetails from "./pages/refugee/RefugeeDetails";
import Emergency from "./pages/Emergency"; 
import Donation  from "./pages/Donation";
import Refugee from "./pages/Refugee"; 
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import VerifyOtpPage from "./pages/VerifyOtpPage";
import VerifyRegistration from "./pages/VerifyRegistration";
import VolunteerProfile from "./pages/VolunteerProfile";

const App = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} /> 
        <Route path="/contact" element={<Contact />} />
        <Route path="/request-help" element={<AidRequest />} />
        <Route path="/emergency" element={<Emergency />} />
        <Route path="/donation"  element={<Donation/>}  />  
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/verify-registration" element={<VerifyRegistration/>}/>


     
      </Route>

<Route path="/verify-otp" element={<VerifyOtpPage />}/>

      {/* Dashboard */}
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/volunteer-form" element={<VolunteerForm />} />
      <Route path="/user-dashboard" element={<UserDashboard />} />
      <Route path="/volunteer-dashboard" element={<VolunteerDashboard />} />
      <Route path="/refugee-dashboard" element={<Refugee />} />
      <Route path="/refugee/:id" element={<RefugeeDetails />} />
      <Route path="/emergency" element={<Emergency />} />
      <Route path="/donation"  element={<Donation/>}/>
       <Route path="/volunteer-profile" element={<VolunteerProfile />} />
     </Routes>
  );
};

export default App;