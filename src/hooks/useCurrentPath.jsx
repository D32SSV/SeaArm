import { useLocation } from "react-router-dom";

const useCurrentPath = () => {
  const location = useLocation();
  const path = location.pathname?.slice(1) || "Awaiting Pathname";

  return path
};

export default useCurrentPath;
