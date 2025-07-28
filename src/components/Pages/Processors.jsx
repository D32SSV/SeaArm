import React, { useState } from "react";
import useCurrentPath from "../../hooks/useCurrentPath";
// import ProcessorCard from "../reusableComponents/cards/ProcessorCard";
import { useAuthData } from "../../hooks/useAuthData";
import { useDispatch } from "react-redux";
import ProcessorCard from "../reusableComponents/cards/ProcessorCard";
import AddProcessor from "../rightSideBars/processor/AddProcessor";
import EditProcessor from "../rightSideBars/processor/EditProcessor";
import ViewProcessor from "../rightSideBars/processor/ViewProcessor";

const Processors = () => {
  const path = useCurrentPath();
  const dispatch = useDispatch();
  const { data, id, token } = useAuthData();
  const processors = data.processor || [];
  // console.log(processors,data);

  const [isAddProcessorOpen, setIsAddProcessorOpen] = useState(false);
  const [isEditProcessorOpen, setIsEditProcessorOpen] = useState(false);
  const [isViewProcessorOpen, setIsViewProcessorOpen] = useState(false);
  const [selectedProcessorForView, setSelectedProcessorForView] =
    useState(null);
  const [selectedProcessorForEdit, setSelectedProcessorForEdit] =
    useState(null);

  const addProcessorSideBar = () => {
    setIsAddProcessorOpen((prev) => !prev);
  };

  const handleViewProcessorSideBar = (processor = null) => {
    setSelectedProcessorForView(processor);
    setIsViewProcessorOpen((prev) => !prev);
  };
  const handleEditProcessorSideBar = (processor = null) => {
    setSelectedProcessorForEdit(processor);
    setIsEditProcessorOpen((prev) => !prev);
  };
  const handleCloseSideBar = () => {
    setSelectedProcessorForView(null);
    setIsViewProcessorOpen(false);
  };

  return (
    <div className="overflow-auto px-2 h-[calc(100vh-7rem)]">
      <div className="collabDiv">
        <p className="collabHeading">Your {"Processor"}s</p>
        <button className="collabButton" onClick={() => addProcessorSideBar()}>
          Add Processor
        </button>
      </div>
      <div className="flex items-center justify-start gap-8 flex-wrap my-6">
        {processors?.map((t, id) => {
          return (
            <ProcessorCard
              key={id}
              processor={t}
              handleClick={() => handleViewProcessorSideBar(t)}
            />
          );
        })}
      </div>

      <AddProcessor isOpen={isAddProcessorOpen} onClose={addProcessorSideBar} />
      {selectedProcessorForEdit && (
        <EditProcessor
          isOpen={isEditProcessorOpen}
          onClose={handleEditProcessorSideBar}
          processor={selectedProcessorForEdit}
        />
      )}
      {selectedProcessorForView && (
        <ViewProcessor
          isOpen={isViewProcessorOpen}
          onClose={handleCloseSideBar}
          processor={selectedProcessorForView}
          handleEdit={handleEditProcessorSideBar}
        />
      )}
    </div>
  );
};

export default Processors;
