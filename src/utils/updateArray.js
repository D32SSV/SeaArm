export function updateArray(arr, updatedData, id) {
  return arr.map((item) => (item?._id === id ? updatedData : item));
}
