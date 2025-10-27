import React, { useState, useEffect, useContext } from "react";
import { FaBookmark, FaBookReader, FaUserPlus } from "react-icons/fa";
import { IoMdListBox } from "react-icons/io";
import { MdAddHomeWork } from "react-icons/md";
import { BiSolidMessageSquareAdd } from "react-icons/bi";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import TaskList from "./TaskList";
import { AppContent } from "../Context/AppContext";
import { toast } from "react-toastify";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { userdata } = useContext(AppContent);

  const [tasks, setTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState("basic");
  const [selectedTask, setSelectedTask] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    dueDate: "",
    dueTime: "",
    category: "",
    status: "Pending",
    progress: 0,
    description: "",
  });

  // --------------------- Fetch tasks ---------------------
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:3000/api/tasks/getTasks",
          { withCredentials: true }
        );
        if (data.success) setTasks(data.tasks);
      } catch (err) {
        console.error("Fetch tasks error:", err);
      }
    };
    fetchTasks();
  }, []);

  // const addTaskToUI = (task) => setTasks([task, ...tasks]);

  // --------------------- Task actions ---------------------
  const handleDeleteTask = async (task) => {
    try {
      await axios.delete(`http://localhost:3000/api/tasks/${task._id}`, {
        
        withCredentials: true,
      });
      setTasks(tasks.filter((t) => t._id !== task._id));
      toast.success("Deleted Successfully")
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete task!");
    }
  };
  const handleToggleFavorite = async (task) => {
    try {
      const updatedTask = {
        ...task,
        category: task.category === "FAVORITE" ? "WORK" : "FAVORITE",
      };
      const { data } = await axios.put(
        `http://localhost:3000/api/tasks/${task._id}`,
        updatedTask,
        { withCredentials: true }
      );
      if (data.success) {
        setTasks((prev) =>
          prev.map((t) => (t._id === data.task._id ? data.task : t))
        );
        toast.success("Task updated successfully");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to update task!");
    }
  };

  const handleEditClick = (task) => {
    setSelectedTask(task);
    setFormData(task); // pre-fill modal
    setShowModal(true);
    setActiveTab("basic");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const updateTask = async () => {
    try {
      const { data } = await axios.put(
        `http://localhost:3000/api/tasks/${selectedTask._id}`,
        formData,
        { withCredentials: true }
      );

      if (data.success) {
        setTasks((prev) =>
          prev.map((t) => (t._id === data.task._id ? data.task : t))
        );

        toast.success("Task updated successfully");

        setShowModal(false);
        setSelectedTask(null);
        setFormData({
          title: "",
          dueDate: "",
          dueTime: "",
          category: "",
          status: "Pending",
          progress: 0,
          description: "",
        });
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to update task!");
    }
  };

  const createTask = async () => {
    try {
      const { data } = await axios.post(
        "http://localhost:3000/api/tasks/createTask",
        formData,
        { withCredentials: true }
      );

      if (data.success) {
        setTasks((prev) => {
          // Only add if not already in state
          if (!prev.find((t) => t._id === data.task._id)) {
            return [data.task, ...prev];
          }
          return prev;
        });

        toast.success("Task Added Successfully");

        setShowModal(false);
        setFormData({
          title: "",
          dueDate: "",
          dueTime: "",
          category: "",
          status: "Pending",
          progress: 0,
          description: "",
        });
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to create task!");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    selectedTask ? updateTask() : createTask();
  };

  // --------------------- Navbar ---------------------
  const pathMap = {
    "/all": { label: "ALL TASK", category: "ALL", icon: IoMdListBox },
    "/favorite": { label: "FAVORITE", category: "FAVORITE", icon: FaBookmark },
    "/work": { label: "WORK", category: "WORK", icon: MdAddHomeWork },
    "/personal": { label: "PERSONAL", category: "PERSONAL", icon: FaUserPlus },
    "/learning": {
      label: "LEARNING",
      category: "LEARNING",
      icon: FaBookReader,
    },
  };

  const current = pathMap[location.pathname] || {
    label: "ALL TASK",
    category: "ALL",
    icon: IoMdListBox,
  };

  const getNavItemClass = (path) =>
    `px-2 py-2 cursor-pointer rounded transition ${
      location.pathname === path ? "bg-blue-600 text-white" : "text-blue-600"
    }`;

  const filteredTasks = tasks.filter((task) => {
    if (current.category === "ALL") return true;
    return task.category === current.category;
  });

  // --------------------- Render ---------------------
  return (
    <div>
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 shadow-md bg-white relative">
        <div className="flex items-center gap-6">
          <div className="w-20 cursor-pointer">
            <img onClick={() => navigate("/")} src="./EVSLogo.png" alt="Logo" />
          </div>
          <ul className="flex items-center gap-1 text-blue-600 font-bold">
            {Object.keys(pathMap).map((path) => (
              <li
                key={path}
                onClick={() => navigate(path)}
                className={getNavItemClass(path)}
              >
                <p className="flex items-center gap-1 font-medium">
                  {React.createElement(pathMap[path].icon)}{" "}
                  {pathMap[path].label}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-4">
          {userdata ? (
            <>
              <div className="relative group">
                <div className="w-9 h-9 flex justify-center items-center rounded-full bg-blue-500 text-white cursor-pointer">
                  {userdata.name[0].toUpperCase()}
                </div>
                <div className="absolute hidden group-hover:block top-10 right-0 z-10 bg-white text-black rounded shadow-md">
                  <ul className="list-none m-0 p-2 text-sm min-w-[150px]">
                    <li className="py-2 px-3 font-medium text-gray-700">
                      {userdata.name}
                    </li>
                    <li
                      onClick={() => navigate("/login")}
                      className="py-1 px-2 hover:bg-gray-200 cursor-pointer pr-10"
                    >
                      Logout
                    </li>
                  </ul>
                </div>
              </div>
              <button
                onClick={() => setShowModal(true)}
                className="flex items-center gap-1 bg-blue-600 text-white px-4 py-2 rounded"
              >
                <BiSolidMessageSquareAdd className="w-6 h-6" /> ADD TASK
              </button>
            </>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="flex items-center gap-2 border border-gray-500 rounded-full px-6 py-2 text-gray-600 hover:bg-gray-100"
            >
              Login
            </button>
          )}
        </div>
      </nav>

      {/* Heading */}
      <section className="mt-5 mx-10 px-10 py-4 text-blue-600 text-xl font-bold shadow-md bg-white relative">
        <p className="flex items-center gap-2 font-medium text-xl">
          {React.createElement(current.icon, { className: "w-6 h-6" })}{" "}
          {current.label}
        </p>
      </section>

      {/* Task List */}
      <section className="mt-4 mx-10">
        <TaskList
          tasks={filteredTasks}
          onDelete={handleDeleteTask}
          onEditClick={handleEditClick}
          onToggleFavorite={handleToggleFavorite}
        />
      </section>

      {/* Add/Edit Task Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white rounded shadow-lg w-2xl overflow-hidden animate-fadeIn">
            <div className="bg-blue-600 text-white px-4 py-3">
              <h2 className="text-xl font-bold">Task Detail</h2>
            </div>

            {/* Tabs */}
            <div className="flex px-6 pt-6 gap-4 mb-4">
              <button
                onClick={() => setActiveTab("basic")}
                className={`pb-2 font-medium ${
                  activeTab === "basic"
                    ? "border-b-2 border-blue-600 text-blue-600"
                    : "text-gray-500"
                }`}
              >
                Basic
              </button>
              <button
                onClick={() => setActiveTab("more")}
                className={`pb-2 font-medium ${
                  activeTab === "more"
                    ? "border-b-2 border-blue-600 text-blue-600"
                    : "text-gray-500"
                }`}
              >
                More
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 px-4 pb-2 my-2">
              {activeTab === "basic" && (
                <div className="space-y-4">
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Title"
                    className="w-full border rounded-lg px-3 py-2"
                  />
                  <div className="flex gap-2">
                    <input
                      type="date"
                      name="dueDate"
                      value={formData.dueDate}
                      onChange={handleChange}
                      className="flex-1 border rounded-lg px-3 py-2"
                    />
                    <input
                      type="time"
                      name="dueTime"
                      value={formData.dueTime}
                      onChange={handleChange}
                      className="flex-1 border rounded-lg px-3 py-2"
                    />
                  </div>
                  <div className="flex gap-2">
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="flex-1 border rounded-lg px-3 py-2"
                    >
                      <option value="" disabled>
                        Category
                      </option>
                      <option value="FAVORITE">FAVORITE</option>
                      <option value="WORK">WORK</option>
                      <option value="PERSONAL">PERSONAL</option>
                      <option value="LEARNING">LEARNING</option>
                    </select>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      className="flex-1 border rounded-lg px-3 py-2"
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                      <option value="To-Do">To-Do</option>
                    </select>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowModal(false)}
                      className="px-4 py-2 bg-gray-200 rounded"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("more")}
                      className="px-4 py-2 bg-blue-600 text-white rounded"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}

              {activeTab === "more" && (
                <div className="space-y-4">
                  <input
                    type="number"
                    name="progress"
                    placeholder="Progress (%)"
                    min="0"
                    max="100"
                    step={25}
                    value={formData.progress}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-3 py-2"
                  />
                  <textarea
                    name="description"
                    placeholder="Description"
                    rows={4}
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-3 py-2"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowModal(false)}
                      className="px-4 py-2 bg-gray-200 rounded"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-green-600 text-white rounded"
                    >
                      Submit
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
