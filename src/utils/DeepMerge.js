export default function deepMerge(target = {}, source = {}) {
  const isObject = (obj) =>
    obj && typeof obj === "object" && !Array.isArray(obj);

  const output = { ...target };

  for (const key in source) {
    if (isObject(source[key]) && isObject(target[key])) {
      output[key] = deepMerge(target[key], source[key]);
    } else {
      output[key] = source[key];
    }
  }

  return output;
}
