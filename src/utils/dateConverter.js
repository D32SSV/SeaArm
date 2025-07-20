export const dateConverter = (date) => {
  const updatedDate = new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  return updatedDate;
};

export function isValidDate(date) {
  return date instanceof Date && !isNaN(date.getTime());
}
