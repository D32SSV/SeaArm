import React, { useState } from "react";
import useCurrentPath from "../../hooks/useCurrentPath";
import EventCard from "../reusableComponents/cards/EventCard";
import { useAuthData } from "../../hooks/useAuthData";
import { useDispatch } from "react-redux";
import AddEvent from "../rightSideBars/eventLead/event/AddEvent";
import EditEvent from "../rightSideBars/eventLead/event/EditEvent";
import ViewEvent from "../rightSideBars/eventLead/event/ViewEvent";

const Events = () => {
  const path = useCurrentPath();
  const dispatch = useDispatch();
  const { data, id, token } = useAuthData();
  const events = data.event || [];
  // console.log(events,data);

  const [isAddEventOpen, setIsAddEventOpen] = useState(false);
  const [isEditEventOpen, setIsEditEventOpen] = useState(false);
  const [isViewEventOpen, setIsViewEventOpen] = useState(false);
  const [selectedEventForView, setSelectedEventForView] = useState(null);
  const [selectedEventForEdit, setSelectedEventForEdit] = useState(null);

  const addEventSideBar = () => {
    setIsAddEventOpen((prev) => !prev);
  };

  const handleViewEventSideBar = (event = null) => {
    setSelectedEventForView(event);
    setIsViewEventOpen((prev) => !prev);
  };
  const handleEditEventSideBar = (event = null) => {
    setSelectedEventForEdit(event);
    setIsEditEventOpen((prev) => !prev);
  };
  const handleCloseSideBar = () => {
    setSelectedEventForView(null);
    setIsViewEventOpen(false);
  };

  return (
    <div className="overflow-auto px-2 h-[calc(100vh-7rem)]">
      <div className="collabDiv">
        <p className="collabHeading">Your {"Event"}s</p>
        <button className="collabButton" onClick={() => addEventSideBar()}>
          Add Event
        </button>
      </div>
      <div className="flex items-center justify-start gap-8 flex-wrap my-6">
        {events?.map((t, id) => {
          return (
            <EventCard
              key={id}
              event={t}
              handleClick={() => handleViewEventSideBar(t)}
            />
          );
        })}
      </div>

      <AddEvent isOpen={isAddEventOpen} onClose={addEventSideBar} />
      <EditEvent
        isOpen={isEditEventOpen}
        onClose={handleEditEventSideBar}
        event={selectedEventForEdit}
      />
      {/* {selectedEventForView && ( */}
      <ViewEvent
        isOpen={isViewEventOpen}
        onClose={handleCloseSideBar}
        event={selectedEventForView}
        handleEdit={handleEditEventSideBar}
      />
      {/* )} */}
    </div>
  );
};

export default Events;
