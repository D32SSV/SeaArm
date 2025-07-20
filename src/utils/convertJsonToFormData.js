export const convertJsonToFormData = (data) => {
  const formData = new FormData();

  const appendFormData = (formData, key, value) => {
    if (value instanceof File) {
      formData.append(key, value);
    } else if (value instanceof Blob) {
      formData.append(key, value, "blob");
    } else if (typeof value === "object" && value !== null) {
      Object.entries(value).forEach(([subKey, subValue]) => {
        appendFormData(formData, `${key}[${subKey}]`, subValue);
      });
    } else {
      formData.append(key, value ?? "");
    }
  };

  Object.entries(data).forEach(([key, value]) => {
    appendFormData(formData, key, value);
  });

  return formData;
};
