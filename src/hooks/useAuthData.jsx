import { useSelector } from "react-redux";

export function useAuthData() {
  let token = useSelector((state) => state?.auth?.token);
  let id = useSelector((state) => state?.auth?.user?._id);
  return { token, id };
}
