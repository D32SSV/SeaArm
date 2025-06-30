import React, { useState } from "react";
import useCurrentPath from "../../hooks/useCurrentPath";
import TeamCard from "../reusableComponents/cards/TeamCard";
import AddTeam from "../rightSideBars/team/AddTeam";
import ViewTeam from "../rightSideBars/team/ViewTeam";
import EditTeam from "../rightSideBars/team/EditTeam";
import { useSelector } from "react-redux";

const Team = () => {
  const path = useCurrentPath();
  const teams = useSelector((state) => state.auth.data.team);
  const [isAddTeamOpen, setIsAddTeamOpen] = useState(false);
  const [isEditTeamOpen, setIsEditTeamOpen] = useState(false);
  const [isViewTeamOpen, setIsViewTeamOpen] = useState(false);
  const [selectedTeamForView, setSelectedTeamForView] = useState(null);
  const [selectedTeamForEdit, setSelectedTeamForEdit] = useState(null);

  const handleAddTeamSideBar = () => {
    setIsAddTeamOpen((prev) => !prev);
  };

  const handleViewTeamSideBar = (team = null) => {
    setSelectedTeamForView(team);
    setIsViewTeamOpen((prev) => !prev);
  };
  const handleEditTeamSideBar = (team = null) => {
    setSelectedTeamForEdit(team);
    setIsEditTeamOpen((prev) => !prev);
  };
  const handleCloseSideBar = () => {
    setSelectedTeamForView(null);
    setIsViewTeamOpen(false);
  };
  // console.table(teams);
  return (
    <div className="overflow-auto px-2 h-[calc(100vh-7rem)]">
      <div className="collabDiv">
        <p className="collabHeading">Your {path}</p>
        <button className="collabButton" onClick={() => handleAddTeamSideBar()}>
          Add Member
        </button>
        {/* <button
          className={`font-semibold ${
            cardData.length > 0
              ? "text-sd_violet"
              : "text-gray-400 pointer-events-none"
          }`}
          onClick={() =>
            navigate("/view-all-team", {
              state: { data: cardData, type: "team" },
            })
          }
        >
          View All &gt;&gt;
        </button> */}
      </div>
      <div className="flex items-center justify-start gap-8 flex-wrap my-6">
        {teams.map((t, id) => {
          return (
            <TeamCard
              key={id}
              data={t}
              handleClick={() => handleViewTeamSideBar(t)}
            />
          );
        })}
      </div>

      <AddTeam isOpen={isAddTeamOpen} onClose={handleAddTeamSideBar} />
      <EditTeam
        isOpen={isEditTeamOpen}
        onClose={handleEditTeamSideBar}
        team={selectedTeamForEdit}
      />
      <ViewTeam
        isOpen={isViewTeamOpen}
        onClose={handleCloseSideBar}
        team={selectedTeamForView}
        handleEdit={handleEditTeamSideBar}
      />
    </div>
  );
};

export default Team;
