import React from "react";
import {
  FaTrash,
  FaStar,
  FaCalendarAlt,
  FaClock,
  FaTasks,
  FaCheckCircle,
  FaHourglassHalf,
  FaEdit,
} from "react-icons/fa";
import { LuCircleDashed } from "react-icons/lu";

export default function TaskList({
  tasks,
  onDelete,
  onEditClick,
  onToggleFavorite,
  showFavoriteButton = true,
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {tasks.map((task) => (
        <div
          key={task._id}
          className="border rounded-lg shadow p-4 bg-white relative"
        >
          {/* Colored side bar */}
          <div
            className={`absolute left-0  h-15 w-1 rounded-l-lg ${
              task.category === "WORK"
                ? "bg-purple-600"
                : task.category === "LEARNING"
                ? "bg-green-600"
                : task.category === "PERSONAL"
                ? "bg-orange-600"
                : "bg-blue-600"
            }`}
          ></div>

          {/* Task Title */}
          <h3 className="text-lg font-semibold ml-2">{task.title}</h3>

          {/* Date & Time */}
          <div className="flex items-center gap-4 ml-2 mt-2 text-gray-600 text-sm">
            <div className="flex items-center gap-1">
              <span>
                <FaCalendarAlt
                  className={`${
                    task.category === "WORK"
                      ? "text-purple-600"
                      : task.category === "LEARNING"
                      ? "text-green-600"
                      : task.category === "PERSONAL"
                      ? "text-orange-600"
                      : "text-blue-600"
                  }`}
                />
              </span>
              <span>{task.dueDate}</span>
            </div>
            <div className="flex items-center gap-1">
              <span>
                <FaClock
                  className={`${
                    task.category === "WORK"
                      ? "text-purple-600"
                      : task.category === "LEARNING"
                      ? "text-green-600"
                      : task.category === "PERSONAL"
                      ? "text-orange-600"
                      : "text-blue-600"
                  }`}
                />
              </span>
              <span>{task.dueTime}</span>
            </div>
          </div>

          {/* Description */}
          <p className="mt-2 ml-2 text-gray-700">{task.description}</p>

          {/* Progress & Status */}
          <div className="flex items-center justify-between mt-2 ml-2 text-sm">
            {/* Progress */}
            <div className="flex items-center gap-2">
              <LuCircleDashed
                className={` text-xl font-bold ${
                  task.category === "WORK"
                    ? "text-purple-600"
                    : task.category === "LEARNING"
                    ? "text-green-600"
                    : task.category === "PERSONAL"
                    ? "text-orange-600"
                    : "text-blue-600"
                }`}
              />
              <span className="text-gray-700 font-medium">
                Progress: {task.progress}%
              </span>
            </div>

            {/* Status */}
            <div className="flex items-center gap-2">
              {task.status === "Completed" ? (
                <FaCheckCircle
                  className={`${
                    task.category === "WORK"
                      ? "text-purple-600"
                      : task.category === "LEARNING"
                      ? "text-green-600"
                      : task.category === "PERSONAL"
                      ? "text-orange-600"
                      : "text-blue-600"
                  }`}
                />
              ) : (
                <FaHourglassHalf
                  className={`${
                    task.category === "WORK"
                      ? "text-purple-600"
                      : task.category === "LEARNING"
                      ? "text-green-600"
                      : task.category === "PERSONAL"
                      ? "text-orange-600"
                      : "text-blue-600"
                  }`}
                />
              )}
              <span className="text-gray-700 font-medium">{task.status}</span>
            </div>
          </div>

          {/* Action Buttons */}
          {/* Action Buttons */}
          <div className="flex justify-between items-center mt-4 ml-2">
            {/* Left side: Edit & Delete */}
            <div className="flex gap-3">
              <button onClick={() => onEditClick(task)}>
                <FaEdit className="text-blue-500" />
              </button>
              <button onClick={() => onDelete(task)}>
                <FaTrash className="text-red-500" />
              </button>
            </div>

            {showFavoriteButton && onToggleFavorite && (
              <button onClick={() => onToggleFavorite(task)}>
                <FaStar
                  className={`${
                    task.isFavorite ? "text-yellow-500" : "text-gray-400"
                  }`}
                />
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
