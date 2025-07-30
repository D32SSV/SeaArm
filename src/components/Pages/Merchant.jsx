import React, { useState } from "react";
import { useAuthData } from "../../hooks/useAuthData";
import MerchantCard from "../reusableComponents/cards/MerchantCard";
import AddMerchant from "../rightSideBars/merchant/AddMerchant";
import EditMerchant from "../rightSideBars/merchant/EditMerchant";
import ViewMerchant from "../rightSideBars/merchant/ViewMerchant";

const Merchant = () => {
  const { data } = useAuthData();
  const { merchant,compliance } = data;

  console.log(compliance);

  const [isAddMerchantOpen, setIsAddMerchantOpen] = useState(false);
  const [isEditMerchantOpen, setIsEditMerchantOpen] = useState(false);
  const [isViewMerchantOpen, setIsViewMerchantOpen] = useState(false);
  const [selectedMerchantForView, setSelectedMerchantForView] = useState(null);
  const [selectedMerchantForEdit, setSelectedMerchantForEdit] = useState(null);

  const addMerchantSideBar = () => {
    setIsAddMerchantOpen((prev) => !prev);
  };

  const handleViewMerchantSideBar = (merchant = null) => {
    setSelectedMerchantForView(merchant);
    setIsViewMerchantOpen((prev) => !prev);
  };
  const handleEditMerchantSideBar = (merchant = null) => {
    setSelectedMerchantForEdit(merchant);
    setIsEditMerchantOpen((prev) => !prev);
  };
  const handleCloseSideBar = () => {
    setSelectedMerchantForView(null);
    setIsViewMerchantOpen(false);
  };
  return (
    <div className="overflow-auto px-2 h-[calc(100vh-7rem)]">
      <div className="collabDiv">
        <p className="collabHeading">Your {"Merchant"}s</p>
        <button className="collabButton" onClick={() => addMerchantSideBar()}>
          Add Merchant
        </button>
      </div>
      <div className="flex items-center justify-start gap-8 flex-wrap my-6">
        {merchant?.map((t, id) => {
          return (
            <MerchantCard
              key={id}
              merchant={t}
              handleClick={() => handleViewMerchantSideBar(t)}
            />
          );
        })}
      </div>

      <AddMerchant isOpen={isAddMerchantOpen} onClose={addMerchantSideBar} />
      {selectedMerchantForEdit && (
        <EditMerchant
          isOpen={isEditMerchantOpen}
          onClose={handleEditMerchantSideBar}
          merchant={selectedMerchantForEdit}
        />
      )}
      {selectedMerchantForView && (
        <ViewMerchant
          isOpen={isViewMerchantOpen}
          onClose={handleCloseSideBar}
          merchant={selectedMerchantForView}
          handleEdit={handleEditMerchantSideBar}
        />
      )}
    </div>
  );
};

export default Merchant;
