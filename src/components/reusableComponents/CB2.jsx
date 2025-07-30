const CB2 = ({ title, isBordered, ...props }) => {
  return (
    <button
      {...props}
      className={`whitespace-nowrap px-4 pt-2 pb-1 mb-[16px] md:min-w-[200px] md:max-w-[240px] md:h-[44px] text-[24px]/6 font-semibold font-jose cursor-pointer bg-white rounded-[18px] text-center ${
        isBordered
          ? "border-b-2 border-r-2 border-pink-400 dark:border-crypto_violet shadow-button_shadow hover:bg-sdl"
          : "border-b-2 border-r-2 hover:border-pink-400 dark:border-crypto_violet hover:bg-sdl shadow-[4px_4px_8px_rgba(226,215,236)]"
      }`}
    >
      {title}
    </button>
  );
};

export default CB2;
