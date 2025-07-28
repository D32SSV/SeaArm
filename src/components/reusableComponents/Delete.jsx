import Loader from "./Loader";
const Delete = ({ onConfirm, onCancel, err, loader }) => {
  const handleOutSideClick = (e) => {
    if (e.target === e.currentTarget) {
      onCancel();
    }
  };
  return (
    <div
      className="fixed inset-0 dark:bg-crypto_violet/80 bg-pink-500/30 flex justify-center items-center transition-all duration-300 ease-in-out font-jose z-20"
      onClick={handleOutSideClick}
    >
      <div className="fixed h-max w-max p-6 md:p-8 dark:bg-sdl bg-pink-400 dark:border-crypto_violet border-pink-400 rounded-3xl border-1 shadow-custom_shadow flex flex-col items-center justify-center gap-8">
        <p className="md:text-[28px]/7">Are you sure you want to delete?</p>
        <div className="flex items-center justify-between gap-12 md:gap-8">
          <button
            className="w-max pt-2 pb-1 px-6 md:px-12 text-lg text-center rounded-xl border-r-1 border-b-1 text-pink-600 hover:text-pink-100 dark:hover:bg-pink-500 hover:bg-sdl bg-pink-300"
            onClick={onConfirm}
          >
            {loader ? <Loader /> : "Yes"}
          </button>
          <button
            className="w-max pt-2 pb-1 px-6 md:px-12 text-lg text-center rounded-xl border-r-1 border-b-1 dark:border-crypto_violet border-pink-600 dark:bg-pink-500 bg-sdl"
            onClick={onCancel}
          >
            No
          </button>
        </div>
        {err && <small className="text-red-500 text-left">{err}</small>}
      </div>
    </div>
  );
};

export default Delete;
