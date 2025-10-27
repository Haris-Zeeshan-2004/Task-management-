// import React, { useState, useEffect } from "react";
// import TaskList from "../Components/TaskList";
// import axios from "axios";

// export default function Dashboard() {
//   const [tasks, setTasks] = useState([]);

//   const backendurl = import.meta.env.VITE_BACKEND_URL;

//   // Fetch tasks
//   const fetchTasks = async () => {
//     try {
//       const res = await axios.get(`${backendurl}/api/tasks/getTasks`, {
//         withCredentials: true, // cookies/session ke liye
//       });
//       setTasks(res.data.tasks || []); // backend se jo format aa raha ho uske hisaab se
//     } catch (err) {
//       console.error("Error fetching tasks:", err);
//     }
//   };

//   // Delete task
//   const handleDelete = async (task) => {
//     try {
//       await axios.delete(`${backendurl}/api/tasks/${task._id}`, {
//         withCredentials: true,
//       });
//       setTasks(tasks.filter((t) => t._id !== task._id));
//     } catch (err) {
//       console.error("Error deleting task:", err);
//     }
//   };

//   // Edit task (modal ya form ke liye)
//   const handleEdit = (task) => {
//     console.log("Edit Task:", task);
//   };

//   useEffect(() => {
//     fetchTasks();
//   }, []);

//   return (
//     <div className="p-4">
//       <h1 className="text-2xl font-bold mb-4"></h1>
//       <TaskList tasks={tasks} onDelete={handleDelete} onEdit={handleEdit} />
//     </div>
//   );
// }


import React from 'react'
import Navbar from '../Components/Navbar'

const Dashboard = () => {
  return (
    <div>
      {/* <Navbar/> */}
    </div>
  )
}

export default Dashboard
