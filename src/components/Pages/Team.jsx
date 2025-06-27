import React, { useState } from "react";
import useCurrentPath from "../../hooks/useCurrentPath";
import TeamCard from "../reusableComponents/cards/TeamCard";
import AddTeam from "../rightSideBars/team/AddTeam";
import ViewTeam from "../rightSideBars/team/ViewTeam";
import { useSelector } from "react-redux";

const Team = () => {
  const path = useCurrentPath();
  const teams = useSelector((state) => state.auth.data.team);
  const [isAddTeamOpen, setIsAddTeamOpen] = useState(false);
  const [isEditTeamOpen, setIsEditTeamOpen] = useState(false);
  const [isViewTeamOpen, setIsViewTeamOpen] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState(null);

  const handleAddTeamSideBar = () => {
    setIsAddTeamOpen((prev) => !prev);
  };

  const handleViewTeamSideBar = (team = null) => {
    setSelectedTeam(team);
    setIsViewTeamOpen((prev) => !prev);
  };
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
      {/* <EditTeam
          isOpen={isEditTeamOpen}
          onClose={handleEditTeamSideBar}
          team={selectedTeam}
          onUpdateTeam={(updatedTeam) => {
            setTeams((prevTeams) =>
              prevTeams.map((team) =>
                team._id === updatedTeam._id ? updatedTeam : team
              )
            );
          }}
        /> */}
      <ViewTeam
        isOpen={isViewTeamOpen}
        onClose={handleViewTeamSideBar}
        team={selectedTeam}
      />
    </div>
  );
};

export default Team;
