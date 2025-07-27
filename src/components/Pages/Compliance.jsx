import React, { useState } from "react";
import ComplianceCard from "../reusableComponents/cards/ComplianceCard";
import ViewCompliance from "../rightSideBars/compliance/ViewCompliance";
import EditCompliance from "../rightSideBars/compliance/EditCompliance";
import useCurrentPath from "../../hooks/useCurrentPath";
import { useDispatch } from "react-redux";
import { useAuthData } from "../../hooks/useAuthData";
import { useParams } from "react-router-dom";

const Compliance = () => {
  const { data, id, token } = useAuthData();
  const compliance = data?.compliance || [];
  // console.log(data);

  const [isEditComplianceOpen, setIsEditComplianceOpen] = useState(false);
  const [isViewComplianceOpen, setIsViewComplianceOpen] = useState(false);
  const [selectedComplianceForView, setSelectedComplianceForView] = useState(null);
  const [selectedComplianceForEdit, setSelectedComplianceForEdit] = useState(null);

  const handleViewComplianceSideBar = (compliance = null) => {
    setSelectedComplianceForView(compliance);
    setIsViewComplianceOpen((prev) => !prev);
  };
  const handleEditComplianceSideBar = (compliance = null) => {
    setSelectedComplianceForEdit(compliance);
    setIsEditComplianceOpen((prev) => !prev);
  };
  const handleCloseSideBar = () => {
    setSelectedComplianceForView(null);
    setIsViewComplianceOpen(false);
  };
  return (
    <div className="overflow-auto px-2 h-[calc(100vh-7rem)]">
      <div className="collabDiv">
        <p className="collabHeading">Compliance Docs</p>
        {/* <button className="collabButton" onClick={() => handleAddComplianceSideBar()}>
          Add Compliances
        </button> */}
      </div>
      <div className="flex items-center justify-start gap-8 flex-wrap my-6">
        {compliance?.map((t, id) => {
          return (
            <ComplianceCard
              key={id}
              compliance={t}
              handleClick={() => handleViewComplianceSideBar(t)}
            />
          );
        })}
      </div>

      {isEditComplianceOpen && (
        <EditCompliance
          isOpen={isEditComplianceOpen}
          onClose={handleEditComplianceSideBar}
          compliance={selectedComplianceForEdit}
        />
      )}
      {isViewComplianceOpen && (
        <ViewCompliance
          isOpen={isViewComplianceOpen}
          onClose={handleCloseSideBar}
          compliance={selectedComplianceForView}
          handleEdit={handleEditComplianceSideBar}
        />
      )}
    </div>
  );
};

export default Compliance;
