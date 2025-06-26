import React, { useState } from "react";
import useCurrentPath from "../../hooks/useCurrentPath";
import TeamCard from "../reusableComponents/cards/TeamCard";
import AddTeam from "../rightSideBars/team/AddTeam";
import { useSelector } from "react-redux";

const Team = () => {
  const path = useCurrentPath();
  const teams = useSelector((state) => state.auth.data.team);
  const [isAddTeamOpen, setIsAddTeamOpen] = useState(false);
  const [isEditTeamOpen, setIsEditTeamOpen] = useState(false);
  const [isViewTeamOpen, setIsViewTeamOpen] = useState(false);

  const handleAddTeamSideBar = () => {
    setIsAddTeamOpen((prev) => !prev);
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
          return <TeamCard key={id} data={t}/>;
        })}
      </div>
      {/* <div className="view-more-container px-12 flex items-center justify-center flex-wrap xs:px-0">
        {sortedTodayPosts.filter((card) => {
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          const cardDate = new Date(card.dueDate);
          cardDate.setHours(0, 0, 0, 0);
          return cardDate.getTime() === today.getTime();
        }).length > 3 && (
          <button
            className="test-team-today-view-more-btn"
            onClick={handleViewMoreClick}
          >
            {showAll ? "View Less" : "View More"}
          </button>
        )}
      </div> */}
      <div className="view-more-container px-12 xs:px-0 flex items-center justify-start mt-6">
        {/* <div className="view-more-row mb-32">
          <div className="flex items-center justify-start gap-12 flex-wrap">
            {!loading && teams.length > 0 ? (
              teams.map((teamMember) => {
                return (
                  <TeamMemberCard
                    handleClick={() => handleViewTeamSideBar(teamMember)}
                    key={teamMember._id}
                    teamMember={teamMember}
                    handleView={() => handleViewTeamSideBar(teamMember)}
                    handleEdit={() => handleEditTeamSideBar(teamMember)}
                    handleDelete={() => handleDelete(teamMember._id)}
                  />
                );
              })
            ) : (
              <p className="text-center text-gray-500 mt-4">
                No team members found.
              </p>
            )}
          </div>
        </div> */}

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
        />
        <ViewTeam
          isOpen={isViewTeamOpen}
          onClose={handleViewTeamSideBar}
          handleEdit={handleEditTeamSideBar}
          handleDelete={handleDelete}
          team={selectedTeam}
          teamId={selectedTeamId}
        /> */}
      </div>
    </div>
  );
};

export default Team;
