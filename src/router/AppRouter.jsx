import { createBrowserRouter, RouterProvider } from "react-router-dom";
import  Login  from "../components/Login";
import  Signup   from "../components/Signup";
import { UserNavbar } from "../components/user/UserNavbar";
import { AdminSidebar } from "../components/admin/AdminSidebar";
import { CarList } from "../components/user/CarList";
import { AllUserList } from "../components/admin/AllUserList";
import { Forgotpassword } from "../components/user/forgotpassword";
import { ResetPassword } from "../components/user/ResetPassword";
import { Home } from "../components/user/Home";

const router= createBrowserRouter([

    {path:"/",element:<Login/>},
    {path:"/signup",element:<Signup/>},  
    {path:"/forgotpassword",element:<Forgotpassword/>},
    {path:"/reset",element:<ResetPassword/>},
    {path:"/home",element:<Home/>},
        {path:"/user",element:<UserNavbar/>,
        children:[
            {path:"home",element:<Home/>},
                {path:"carlist",element:<CarList/>}
        ]
         
    },
    {
        path:"/admin",element:<AdminSidebar/>,
        children:[
            {path:"alluserlist",element:<AllUserList/>}
        ]
    }


])
const AppRouter =()=>{

    return <RouterProvider router={router}></RouterProvider>
}

export default AppRouter