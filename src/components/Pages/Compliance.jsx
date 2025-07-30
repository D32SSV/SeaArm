import React, { useEffect, useState } from "react";
import ComplianceCard from "../reusableComponents/cards/ComplianceCard";
import ViewCompliance from "../rightSideBars/compliance/ViewCompliance";
import EditCompliance from "../rightSideBars/compliance/EditCompliance";
import { useAuthData } from "../../hooks/useAuthData";
import { useLocation } from "react-router-dom";

const Compliance = () => {
  const { data, id, token } = useAuthData();
  const { compliance } = data || [];
  const location = useLocation();
  const { complianceId } = location?.state || {};

  const [isEditComplianceOpen, setIsEditComplianceOpen] = useState(false);
  const [isViewComplianceOpen, setIsViewComplianceOpen] = useState(false);
  const [selectedComplianceForView, setSelectedComplianceForView] =
    useState(null);
  const [selectedComplianceForEdit, setSelectedComplianceForEdit] =
    useState(null);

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

  useEffect(() => {
    if (complianceId && compliance.length > 0) {
      const doc = compliance.find((f) => f._id === complianceId);
      if (doc) {
        setSelectedComplianceForView(doc);
        setIsViewComplianceOpen(true);
      }
    }
  }, [complianceId]);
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

      <ViewCompliance
        isOpen={isViewComplianceOpen}
        onClose={handleCloseSideBar}
        compliance={selectedComplianceForView}
        handleEdit={handleEditComplianceSideBar}
      />
    </div>
  );
};

export default Compliance;
