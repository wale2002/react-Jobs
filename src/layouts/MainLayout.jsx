// import { Outlet } from 'react-router-dom';
// import { ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import Navbar from '../components/Navbar';

// const MainLayout = () => {
//   return (
//     <>
//       <Navbar />
//       <Outlet />
//       <ToastContainer />
//     </>
//   );
// };
// export default MainLayout;

import { Outlet } from "react-router-dom";
import Navbar1 from "../components/Navbar1";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// whatever page youre on will come from outlet
const MainLayout = () => {
  return (
    <>
      <Navbar1 />
      <Outlet />
      <ToastContainer />
    </>
  );
};

export default MainLayout;
