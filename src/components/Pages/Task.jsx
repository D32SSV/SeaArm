import React, { useState } from "react";
import useCurrentPath from "../../hooks/useCurrentPath";
import TaskCard from "../reusableComponents/cards/TaskCard";
import AddTask from "../rightSideBars/task/AddTask";
import ViewTask from "../rightSideBars/task/ViewTask";
import EditTask from "../rightSideBars/task/EditTask";
import { useAuthData } from "../../hooks/useAuthData";

const Task = () => {
  const path = useCurrentPath();
  const { data } = useAuthData();
  const tasks = data.task.task;
  // console.log("TASK PAGE>><<<", data);

  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  const [isEditTaskOpen, setIsEditTaskOpen] = useState(false);
  const [isViewTaskOpen, setIsViewTaskOpen] = useState(false);
  const [selectedTaskForView, setSelectedTaskForView] = useState(null);
  const [selectedTaskForEdit, setSelectedTaskForEdit] = useState(null);

  const handleAddTaskSideBar = () => {
    setIsAddTaskOpen((prev) => !prev);
  };

  const handleViewTaskSideBar = (task = null) => {
    setSelectedTaskForView(task);
    setIsViewTaskOpen((prev) => !prev);
  };
  const handleEditTaskSideBar = (task = null) => {
    setSelectedTaskForEdit(task);
    setIsEditTaskOpen((prev) => !prev);
  };
  const handleCloseSideBar = () => {
    setSelectedTaskForView(null);
    setIsViewTaskOpen(false);
  };
  // console.table(tasks);
  return (
    <div className="overflow-auto px-2 h-[calc(100vh-7rem)]">
      <div className="collabDiv">
        <p className="collabHeading">Your {path}</p>
        <button className="collabButton" onClick={() => handleAddTaskSideBar()}>
          Add Task
        </button>
        {/* <button
          className={`font-semibold ${
            cardData.length > 0
              ? "text-sd_violet"
              : "text-gray-400 pointer-events-none"
          }`}
          onClick={() =>
            navigate("/view-all-task", {
              state: { data: cardData, type: "task" },
            })
          }
        >
          View All &gt;&gt;
        </button> */}
      </div>
      <div className="flex items-center justify-start gap-8 flex-wrap my-6">
        {tasks?.map((t, id) => {
          return (
            <TaskCard
              key={id}
              task={t}
              handleClick={() => handleViewTaskSideBar(t)}
            />
          );
        })}
      </div>

      <AddTask isOpen={isAddTaskOpen} onClose={handleAddTaskSideBar} />
      <EditTask
        isOpen={isEditTaskOpen}
        onClose={handleEditTaskSideBar}
        task={selectedTaskForEdit}
      />
      <ViewTask
        isOpen={isViewTaskOpen}
        onClose={handleCloseSideBar}
        task={selectedTaskForView}
        handleEdit={handleEditTaskSideBar}
      />
    </div>
  );
};

export default Task;
