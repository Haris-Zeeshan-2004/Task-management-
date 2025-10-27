import { useContext, useState } from "react";
import { FaLongArrowAltRight, FaUser } from "react-icons/fa";
import { IoMdListBox } from "react-icons/io";
import { IoCloudUploadSharp } from "react-icons/io5";
import { RiSave2Fill } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import { AppContent } from "../Context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

export default function Navbar() {
  const navigate = useNavigate();
  const { backendurl, setIsloggedin, fetchUserProfile } =
    useContext(AppContent);

  const [showModal, setShowModal] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [contact, setContact] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      axios.defaults.withCredentials = true;

      if (showModal === "signup") {
        const { data } = await axios.post(`${backendurl}/api/auth/register`, {
          name,
          email,
          password,
          contact,
        });

        if (data.success) {
          toast.success("Account created successfully!");
          setShowModal("login"); // Show login modal after signup
          setName("");
          setEmail("");
          setPassword("");
          setContact("");
        } else {
          toast.error(data.message || "Something went wrong");
        }
      } else if (showModal === "login") {
        const { data } = await axios.post(`${backendurl}/api/auth/login`, {
          email,
          password,
        });

        if (data.success) {
          toast.success("Logged in successfully!");
          setIsloggedin(true);
          await fetchUserProfile();
          setShowModal(null); // Close modal
          navigate("/"); // Redirect to dashboard
        } else {
          toast.error(data.message || "Invalid credentials");
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="flex items-center justify-between px-10 py-4 shadow-md bg-white relative">
        <div className="w-20">
          <img src="./EVSLogo.png" alt="Logo" />
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowModal("login")}
            className="px-5 py-2 flex items-center gap-1 rounded border border-blue-400 text-blue-700 font-medium hover:bg-blue-600 hover:text-white transition"
          >
            Login <FaLongArrowAltRight className="mt-1" />
          </button>
          <button
            onClick={() => setShowModal("signup")}
            className="px-5 py-2 rounded flex items-center gap-1 bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
          >
            <FaUser className="mt-1" /> Signup
          </button>
        </div>
      </nav>

      <section>
        <div className="mt-5 mx-10 px-10 py-4 text-blue-600 text-xl font-bold shadow-md bg-white relative">
          <p className="flex items-center gap-1 font-bold text-xl">
            <IoMdListBox /> ALL TASK
          </p>
        </div>
      </section>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white rounded shadow-lg w-2xl overflow-hidden animate-fadeIn">
            {/* Header */}
            <div className="bg-blue-600 text-white px-4 py-3">
              <h2 className="text-xl font-bold">
                {showModal === "signup" ? "Signup" : "Login"}
              </h2>
            </div>

            {/* Form */}
            <form
              onSubmit={onSubmitHandler}
              className="flex flex-col gap-4 p-6"
            >
              {showModal === "signup" && (
                <input
                  type="text"
                  placeholder="Full Name"
                  className="border p-2 rounded-lg"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              )}

              <input
                type="email"
                placeholder="Email"
                className="border p-2 rounded-lg"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <div className="flex text-center gap-2">
                <input
                  type="password"
                  placeholder="Password"
                  className="border p-2 rounded-lg flex-1"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                {showModal === "signup" && (
                  <input
                    type="text"
                    placeholder="Contact Number"
                    className="border p-2 rounded-lg flex-1"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    required
                  />
                )}
              </div>

              {showModal === "signup" && (
                <div>
                  <button className="px-4 py-2 flex items-center gap-1 font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    <IoCloudUploadSharp className="mt-1" /> UPLOAD FILE
                  </button>
                </div>
              )}

              <div className="flex justify-end gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(null)}
                  className="px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 flex items-center gap-1 font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <RiSave2Fill className="mt-1" /> Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
