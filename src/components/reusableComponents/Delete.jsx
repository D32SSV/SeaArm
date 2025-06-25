const Delete = ({ onConfirm, onCancel }) => {
    const handleOutSideClick = (e) => {
      if (e.target === e.currentTarget) {
        onCancel();
      }
    };
    return (
      <div
        className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center transition-all duration-300 ease-in-out font-jose z-10"
        onClick={handleOutSideClick}
      >
        <div className="fixed h-[18vh] w-[35vw] bg-white rounded-3xl border-1 border-light_violet shadow-custom_shadow flex flex-col items-center justify-center gap-8">
          <p className="text-[28px]/7">Are you sure you want to delete?</p>
          <div className="flex items-center justify-between gap-8">
            <button
              className="w-[8rem] py-1 px-6 text-lg text-center rounded-xl border-r-1 border-b-1 border-light_violet hover:bg-[#a27dc9]"
              onClick={onConfirm}
            >
              Yes
            </button>
            <button
              className="w-[8rem] py-1 px-6 text-lg text-center rounded-xl border-r-1 border-b-1 border-light_violet bg-l_blue hover:bg-white"
              onClick={onCancel}
            >
              No
            </button>
          </div>
        </div>
      </div>
    );
  };
  
  export default Delete;
  