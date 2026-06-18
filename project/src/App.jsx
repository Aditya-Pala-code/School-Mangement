import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Firstpage from "./page/Firstpage";
import Student from "./page/Student";
import StudentDashboard from "./page/StudentDasboard";
import AdminDashboard from "./Admin/AdminDashboard";
import Dashboard from "./Admin/Dashboard";
import Addclass from "./Admin/admindasboard/Addclass";
import AddSubject from "./Admin/admindasboard/AddSubject";
import Classes from "./Admin/Classes";
import Fees from "./Admin/Fees";
import FeeHead from "./Admin/AdminFeec/FeeHead";
import SetFee from "./Admin/AdminFeec/SetFee";
import Feeassgin from "./Admin/admindasboard/Feeassgin";
import AssignFeePage from "./Admin/AdminFeec/AssginFeePage";
import StudentList from "./Admin/AdminFeec/StudentList";
import PayFeeMultiHead from "./Admin/AdminFeec/PayFeeMultiHead";
import DailyFeeReport from "./Admin/AdminFeec/DailyFeeReport";
import FeePaymentReport from "./Admin/AdminFeec/FeePaymentReport";
import DuesReport from "./Admin/AdminFeec/DuesReport";
import Teacher from "./page/Teacher";
import TeacherDashboard from "./page/TeacherDasboard";
import Admin from "./Admin/Admin";
import Ateachers from "./Admin/Ateachers";
import MyClass from "./page/Myclass";
import TeacherAttendance from "./page/TeacherAttantdance";
import AddSubjectToClass from "./Admin/admindasboard/AddSubjectToClass";
import Marks from "./page/Marks/Marks";
import AddMarks from "./page/Marks/AddMarks";

// Optional: 404 Error Page
function ErrorPage() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>404 - Page Not Found 😢</h2>
      <p>The page you are looking for does not exist.</p>
    </div>
  );
}

const route = createBrowserRouter([
  {
    path: "/",
    element: <Firstpage />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/student",
    element: <Student />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/sdasboard",
    element: <StudentDashboard />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/adasboard",
    element: <AdminDashboard />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "dashboard",
        element: <Dashboard />,
        children: [
          {
            path: "addclass",
            element: <Addclass />,
          },
          {
            path: "addsubject",
            element: <AddSubject />,
          },
          {
            path: "addsubjectclasswise",
            element: <AddSubjectToClass />,
          },
        ],
      },
      {
        path: "classes",
        element: <Classes />,
      },
      {
        path: "teacher",
        element: <Ateachers />,
      },
      {
        path: "fees",
        element: <Fees />,
        children: [
          {
            path: "feehead",
            element: <FeeHead />,
          },
          {
            path: "setfee",
            element: <SetFee />,
          },
          {
            path: "feeassgin",
            element: <Feeassgin />,
          },
          {
            path: "assign_fee/:studentId",
            element: <AssignFeePage />,
          },
          {
            path: "studentlists",
            element: <StudentList />,
          },
          {
            path: "payfee/:studentId",
            element: <PayFeeMultiHead />,
          },
          {
            path: "dailyFeePayment",
            element: <DailyFeeReport />,
          },
          {
            path: "dateWisePayment",
            element: <FeePaymentReport />,
          },
          {
            path: "duesReport",
            element: <DuesReport />,
          },
        ],
      },
    ],
  },
  { 
    path: "/teacher", 
    element: <Teacher /> 
  },
  {
    path: "/tdasboard",
    element: <TeacherDashboard />,
    children: [
      { 
        path: "myclass", 
        element: <MyClass /> 

      },
      { 
        path: "studentAttandance", 
        element: <TeacherAttendance />   
      },
      {
        path: "marks",
        element: <Marks />,
        children: [
          { 
            path: "addmarks", 
            element: <AddMarks /> 
          }
        ],
      },
    ],
  },
  { 
    path: "/admin", 
    element: <Admin /> 
  },
]);

function App() {
  return <RouterProvider router={route} />;
}

export default App;
