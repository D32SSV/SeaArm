export const dateConverter = (date) => {
  const updatedDate = new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  return updatedDate;
};

export function isValidDate(date) {
  if (!date) return false;
  let instanceOfDate = new Date(date);
  return !isNaN(instanceOfDate.getTime());
}

export const formatDateFromDB = (isoString) => {
  if (!isoString) return "";
  return new Date(isoString).toISOString().split("T")[0]; 
};
