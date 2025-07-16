import { useLocation } from "react-router-dom";

const Breadcrumb = () => {
  const location = useLocation();
  let path = location.pathname.split("/").filter((path) => path);
  if (path[0] === "event-leads") path[0] = "events";
  return (
    <p className="whitespace-nowrap text-xs pt-1 capitalize font-jose">
      {path.length
        ? ["Dashboard", ...path]
            .filter(
              (name, index, arr) =>
                index !== 1 || name.toLowerCase() !== "dashboard"
            )
            .map((name, index, arr) =>
              index === arr.length - 1 ? name : `${name} > `
            )
        : "Dashboard"}
    </p>
  );
};
export default Breadcrumb;
