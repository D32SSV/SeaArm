import { useNavigate, useNavigation } from "react-router-dom";
import { useAuthData } from "../../../hooks/useAuthData";

const ProcessorCard = ({ handleClick, processor }) => {
  const navigate = useNavigate();
  const { data, id, token } = useAuthData();
  //   const processorId = processor._id;
  const handleLeads = () => {
    navigate(`sdfsdf`);
  };
  const totalLeads = 0;
  // console.log(processor);

  return (
    <div
      onClick={handleClick}
      className="group relative px-3 pt-3 pb-2 w-[17rem] h-max rounded-md border-l-[0.4rem] border-l-pink-400 dark:border-l-lavendar shadow-lg hover:shadow-xl dark:shadow-crypto_violet shadow-pink-300 flex flex-col flex-nowrap gap-2 cursor-pointer"
    >
      <div className="flex flex-nowrap justify-between gap-4">
        <div className="flex flex-col flex-nowrap gap-1">
          <p className="w-[4rem] font-normal text-[0.8rem]/3">Name</p>
          <p className="text-[1rem]/5 font-light">
            {processor?.name?.length > 25
              ? processor?.name?.slice(0, 25) + "..."
              : processor?.name || "N/A"}
          </p>
        </div>
      </div>
      <div className="flex flex-nowrap justify-between gap-4 hidden">
        <div className="flex items-end flex-nowrap gap-1">
          <p className="whitespace-nowrap font-normal text-[0.8rem]/3">
            Total Merchants :
          </p>
          <p className="text-[0.8rem]/3 font-light">{totalLeads}</p>
        </div>
        <div className="flex items-end flex-nowrap gap-1">
          <p className="whitespace-nowrap font-normal text-[0.8rem]/3">
            Status :
          </p>
          <p className="text-[0.8rem]/3 font-light">Active</p>
        </div>
        {/* <div className="flex flex-nowrap gap-1">
          <button
            title="Click to check leads"
            className="w-max h-max text-xs rounded-lg whitespace-nowrap flex items-center cursor-pointer justify-center gap-1 px-2 pt-2 pb-1 bg-pink-300/50 dark:bg-lavendar/60 dark:hover:bg-lavendar/30 hover:bg-pink-300"
            onClick={(e) => {
              e.stopPropagation();
              handleLeads();
            }}
          >
            {totalLeads === 0 ? "Add Lead" : "View All"}
          </button>
        </div> */}
      </div>
    </div>
  );
};

export default ProcessorCard;
