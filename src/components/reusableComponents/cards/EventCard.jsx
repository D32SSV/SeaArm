import { useNavigate, useNavigation } from "react-router-dom";

const EventCard = ({ handleClick, event }) => {
  const navigate = useNavigate();
  const handleLeads = () => {
    const eventId = event._id;
    navigate(`${eventId}`);
  };
  return (
    <div
      onClick={handleClick}
      className="group relative px-3 pt-3 pb-2 w-[17rem] h-max rounded-md border-l-[0.4rem] border-l-pink-400 dark:border-l-lavendar shadow-lg hover:shadow-xl dark:shadow-crypto_violet shadow-pink-300 flex flex-col flex-nowrap gap-2 cursor-pointer"
    >
      <div className="flex flex-nowrap justify-between gap-4">
        <div className="flex flex-col flex-nowrap gap-1">
          <p className="w-[4rem] font-normal text-[0.8rem]/3">Name</p>
          <p className="text-[1rem]/5 font-light">
            {event?.name?.length > 25
              ? event?.name?.slice(0, 25) + "..."
              : event?.name || "N/A"}
          </p>
        </div>
      </div>
      <div className="flex flex-nowrap justify-between gap-4">
        <div className="flex items-end flex-nowrap gap-1">
          <p className="whitespace-nowrap font-normal text-[0.8rem]/3">
            Total Leads
          </p>
          <p className="text-[0.8rem]/3 font-light">
            {event?.createdBy || "N/A"}
          </p>
        </div>
        <div className="flex flex-nowrap gap-1">
          <button
            title="Click to check leads"
            className="w-max h-max rounded-lg whitespace-nowrap flex items-center cursor-pointer justify-center gap-1 px-2 py-1 dark:bg-lavendar/60 dark:hover:bg-lavendar hover:bg-pink-300"
            onClick={(e) => {
              e.stopPropagation();
              handleLeads();
            }}
          >
            <img src="/icons/leads.png" alt="leads" className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
