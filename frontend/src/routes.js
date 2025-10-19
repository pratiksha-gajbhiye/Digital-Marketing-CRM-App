/**
=========================================================
* Material Dashboard 2 React - v2.2.0
=========================================================

* Product Page: https://www.creative-tim.com/product/material-dashboard-react
* Copyright 2023 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

/** 
  All of the routes for the Material Dashboard 2 React are added here,
  You can add a new route, customize the routes and delete the routes here.

  Once you add a new route on this file it will be visible automatically on
  the Sidenav.

  For adding a new route you can follow the existing routes in the routes array.
  1. The `type` key with the `collapse` value is used for a route.
  2. The `type` key with the `title` value is used for a title inside the Sidenav. 
  3. The `type` key with the `divider` value is used for a divider between Sidenav items.
  4. The `name` key is used for the name of the route on the Sidenav.
  5. The `key` key is used for the key of the route (It will help you with the key prop inside a loop).
  6. The `icon` key is used for the icon of the route on the Sidenav, you have to add a node.
  7. The `collapse` key is used for making a collapsible item on the Sidenav that has other routes
  inside (nested routes), you need to pass the nested routes inside an array as a value for the `collapse` key.
  8. The `route` key is used to store the route location which is used for the react router.
  9. The `href` key is used to store the external links location.
  10. The `title` key is only for the item with the type of `title` and its used for the title text on the Sidenav.
  10. The `component` key is used to store the component of its route.
*/

// Material Dashboard 2 React layouts
import Dashboard from "layouts/dashboard";
// import Tables from "layouts/tables";
// import Billing from "layouts/billing";
// import RTL from "layouts/rtl";
import Notifications from "layouts/notifications";
import Profile from "layouts/profile";
import SignIn from "layouts/authentication/sign-in";
import SignUp from "layouts/authentication/sign-up";
import Client from "pages/Client";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import ChatModule from "./pages/ChatModule";
import ProjectManagement from "./pages/ProjectManagement";
import CampaignPage from "./pages/CampaignPage"; // adjust the path if needed
import LeadManagementPage from "./pages/LeadManagementPage"; // ✅ add this import
import TaskPage from "./pages/TaskPage"; // ✅ import TaskPage
import CommentPage from "./pages/CommentPage"; // ✅ import CommentPage
import PerformancePage from "./pages/PerformancePage"; // adjust path if needed
import ContractPage from "./pages/ContractPage"; // adjust path if needed
import Chatbot from "./pages/Chatbot"; // adjust path if needed

// @mui icons
import Icon from "@mui/material/Icon";

const routes = [
  {
    name: "Home",
    key: "home",
    route: "/",
    component: <Home />,
  },
  {
    name: "Login",
    key: "login",
    route: "/login",
    component: <Login />,
  },
  {
    name: "Signup",
    key: "signup",
    route: "/signup",
    component: <Signup />,
  },

  {
    type: "collapse",
    name: "Dashboard",
    key: "dashboard",
    icon: <Icon fontSize="small">dashboard</Icon>,
    route: "/dashboard",
    component: <Dashboard />,
  },
  // {
  //   type: "collapse",
  //   name: "Tables",
  //   key: "tables",
  //   icon: <Icon fontSize="small">table_view</Icon>,
  //   route: "/tables",
  //   component: <Tables />,
  // },
  // {
  //   type: "collapse",
  //   name: "Billing",
  //   key: "billing",
  //   icon: <Icon fontSize="small">receipt_long</Icon>,
  //   route: "/billing",
  //   component: <Billing />,
  // },
  // {
  //   type: "collapse",
  //   name: "RTL",
  //   key: "rtl",
  //   icon: <Icon fontSize="small">format_textdirection_r_to_l</Icon>,
  //   route: "/rtl",
  //   component: <RTL />,
  // },
  {
    type: "collapse",
    name: "Notifications",
    key: "notifications",
    icon: <Icon fontSize="small">notifications</Icon>,
    route: "/notifications",
    component: <Notifications />,
  },
  // {
  //   type: "collapse",
  //   name: "Profile",
  //   key: "profile",
  //   icon: <Icon fontSize="small">person</Icon>,
  //   route: "/profile",
  //   component: <Profile />,
  // },
  // {
  //   type: "collapse",
  //   name: "Sign In",
  //   key: "sign-in",
  //   icon: <Icon fontSize="small">login</Icon>,
  //   route: "/authentication/sign-in",
  //   component: <SignIn />,
  // },
  // {
  //   type: "collapse",
  //   name: "Sign Up",
  //   key: "sign-up",
  //   icon: <Icon fontSize="small">assignment</Icon>,
  //   route: "/authentication/sign-up",
  //   component: <SignUp />,
  // },

  {
    type: "collapse",
    name: "Client",
    key: "client",
    icon: <Icon fontSize="small">groups</Icon>,
    route: "/client",
    component: <Client />,
  },

  // {
  //   type: "collapse",
  //   name: "Chat",
  //   key: "chat",
  //   icon: <Icon fontSize="small">chat</Icon>, // material icon
  //   route: "/chat",
  //   component: (
  //     <ChatModule
  //       currentUser="user1" // you can pass the logged-in user dynamically
  //       chatWith="user2" // or from state/context
  //     />
  //   ),
  // },

  {
    type: "collapse",
    name: "Projects",
    key: "projects",
    icon: <Icon fontSize="small">work</Icon>,
    route: "/projects",
    component: <ProjectManagement />,
  },
  // {
  //   type: "collapse",
  //   name: "Employees",
  //   key: "employees",
  //   icon: <Icon fontSize="small">people</Icon>,
  //   route: "/employees",
  //   component: <EmployeeManagement />,
  // },

  {
    type: "collapse",
    name: "Campaigns", // Name shown on sidebar
    key: "campaigns", // Unique key
    icon: <Icon fontSize="small">campaign</Icon>, // Material icon
    route: "/campaigns", // URL path
    component: <CampaignPage />, // Your component
  },

  {
    type: "collapse",
    name: "Leads",
    key: "leads",
    icon: <Icon fontSize="small">assignment_ind</Icon>,
    route: "/leads",
    component: <LeadManagementPage />,
  },

  {
    type: "collapse",
    name: "Tasks", // ✅ New menu item
    key: "tasks",
    icon: <Icon fontSize="small">task</Icon>, // material icon for tasks
    route: "/tasks",
    component: <TaskPage />, // ✅ TaskPage component
  },

  {
    type: "collapse",
    name: "Comments", // ✅ New menu item
    key: "comments",
    icon: <Icon fontSize="small">comment</Icon>,
    route: "/comments",
    component: <CommentPage />,
  },

  {
    type: "collapse",
    name: "Performance", // Name in the sidebar
    key: "performance", // Unique key
    icon: <Icon fontSize="small">analytics</Icon>, // Material icon
    route: "/performance", // URL path
    component: <PerformancePage />, // Component to render
  },

  {
    type: "collapse",
    name: "All Contracts",
    key: "contracts-list",
    icon: <Icon fontSize="small">list</Icon>,
    route: "/contracts",
    component: <ContractPage />, // <- import this if you have
  },

  {
    type: "collapse",
    name: "Chatbot",
    key: "chatbot",
    icon: <Icon fontSize="small">smart_toy</Icon>,
    route: "/chatbot",
    component: <Chatbot />,
  },
];
export default routes;
