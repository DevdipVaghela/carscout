import { createBrowserRouter, RouterProvider } from "react-router-dom";
import  Login  from "../components/Login";
import  Signup   from "../components/Signup";
import { UserNavbar } from "../components/user/UserNavbar";
import { AdminSidebar } from "../components/admin/AdminSidebar";

import  AllUserList  from "../components/admin/AllUserList";
import { Forgotpassword } from "../components/user/forgotpassword";
import { ResetPassword } from "../components/user/ResetPassword";
import  Home  from "../components/user/Home";

import  CarList  from "../components/user/CarList";
import CarForm from "../components/CarForm";
import CompareCars from "../pages/CompareCars";
import BrowseCar from "../components/user/BrowseCar";
import AddInspectionReport from "../components/admin/AddInspectionReport";
import  AdminDashboard  from "../components/admin/AdminDashboard";
import CarDetails from "../components/user/CarDetails";
import TestDriveDetails from "../pages/seller/TestDriveDetails";
import SellerTestDrives from "../pages/seller/SellerTestDrives";
import BookTestDrive from "../components/user/BookTestDrive";
import MyTestDrives from "../components/user/MyTestDrives";
import AllCarList from "../components/admin/AllCarList";
import AdminLogin from "../components/admin/AdminLogin";
import About from "../components/user/About";
import SellerOffers from "../pages/SellerOffers";
import BuyerOffers from "../pages/BuyerOffers";
import { SellerMyCars } from "../pages/seller/SellerMyCars";
import { EditCar } from "../pages/seller/EditCar";
import SellerAbout from "../pages/seller/SellerAbout";

const router= createBrowserRouter([

    {path:"/",element:<Login/>},
    {path:"/signup",element:<Signup/>},  
    {path:"/forgotpassword",element:<Forgotpassword/>},
    {path:"/reset",element:<ResetPassword/>},
    
        {path:"/user",element:<UserNavbar/>,
        children:[
            {path:"home",element:<Home/>},

                {path:"carlist",element:<CarList/>}
        ]
         
    },
    {path:"/seller/carform",element:<CarForm/>},
    {path:"/user/comparecars",element:<CompareCars/>},
    {path:"/user/about",element:<About/>},
    { path: "/admin",element:<AdminLogin/>},
    {
        path:"/admin",element:<AdminSidebar/>,
        children:[
            {path:"dashboard",element:<AdminDashboard/>},
            {path:"alluserlist",element:<AllUserList/>},
            {path:"allcarlist",element:<AllCarList/>},
            {path:"add-report",element:<AddInspectionReport/>}

        ]
         
    },
    {path:"/user/browsecar",element:<BrowseCar/>},
    { path:"/car-details/:id",element:<CarDetails/>},
    { path:"/seller/testdrive/:id",element:<TestDriveDetails/>},
    { path:"/seller/testdrives",element:<SellerTestDrives/>},
    { path:"/book-test-drive/:carId",element:<BookTestDrive/>},
    { path:"/user/my-testdrives",element:<MyTestDrives/>},
    { path:"/seller/offers",element:<SellerOffers/>},
    {path:"/user/offers",element:<BuyerOffers/>},
    { path:"/seller/mycars",element:<SellerMyCars/> },
    {path: "/seller/editcar/:id",element:<EditCar/>},
    {path:"/seller/sellerabout",element:<SellerAbout/>},


])
const AppRouter =()=>{

    return <RouterProvider router={router}></RouterProvider>
}

export default AppRouter