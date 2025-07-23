import React, { useState } from "react";
import useCurrentPath from "../../hooks/useCurrentPath";
import LeadCard from "../reusableComponents/cards/LeadCard";
import { useAuthData } from "../../hooks/useAuthData";
import { useDispatch } from "react-redux";
import AddLead from "../rightSideBars/eventLead/lead/AddLead";
import EditLead from "../rightSideBars/eventLead/lead/EditLead";
import ViewLead from "../rightSideBars/eventLead/lead/ViewLead";
import { useParams } from "react-router-dom";

const Leads = () => {
  const path = useCurrentPath();
  const dispatch = useDispatch();
  const { data, id, token } = useAuthData();
  const eventId = useParams()?.id;
  const leads = data?.lead?.filter((f) => f.event === eventId) || [];
  // console.log(data);

  const [isAddLeadOpen, setIsAddLeadOpen] = useState(false);
  const [isEditLeadOpen, setIsEditLeadOpen] = useState(false);
  const [isViewLeadOpen, setIsViewLeadOpen] = useState(false);
  const [selectedLeadForView, setSelectedLeadForView] = useState(null);
  const [selectedLeadForEdit, setSelectedLeadForEdit] = useState(null);

  const handleAddLeadSideBar = () => {
    setIsAddLeadOpen((prev) => !prev);
  };

  const handleViewLeadSideBar = (lead = null) => {
    setSelectedLeadForView(lead);
    setIsViewLeadOpen((prev) => !prev);
  };
  const handleEditLeadSideBar = (lead = null) => {
    setSelectedLeadForEdit(lead);
    setIsEditLeadOpen((prev) => !prev);
  };
  const handleCloseSideBar = () => {
    setSelectedLeadForView(null);
    setIsViewLeadOpen(false);
  };

  return (
    <div className="overflow-auto px-2 h-[calc(100vh-7rem)]">
      <div className="collabDiv">
        <p className="collabHeading">Your {"Leads"}</p>
        <button className="collabButton" onClick={() => handleAddLeadSideBar()}>
          Add Leads
        </button>
      </div>
      <div className="flex items-center justify-start gap-8 flex-wrap my-6">
        {leads?.map((t, id) => {
          return (
            <LeadCard
              key={id}
              lead={t}
              handleClick={() => handleViewLeadSideBar(t)}
            />
          );
        })}
      </div>

      <AddLead isOpen={isAddLeadOpen} onClose={handleAddLeadSideBar} />
      <EditLead
        isOpen={isEditLeadOpen}
        onClose={handleEditLeadSideBar}
        lead={selectedLeadForEdit}
      />
      <ViewLead
        isOpen={isViewLeadOpen}
        onClose={handleCloseSideBar}
        lead={selectedLeadForView}
        handleEdit={handleEditLeadSideBar}
      />
    </div>
  );
};

export default Leads;
