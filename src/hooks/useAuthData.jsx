import { useSelector } from "react-redux";

export function useAuthData() {
  let token = useSelector((state) => state?.auth?.token);
  let id = useSelector((state) => state?.auth?.user?._id);
  let data = useSelector((state) => state.auth.data);
  return { token, id, data };
}
