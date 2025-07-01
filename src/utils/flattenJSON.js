export default function flattenJson(obj, parentKey = '', result = {}, sep = '_', parseStringified = true) {
    for (let key in obj) {
      if (!obj.hasOwnProperty(key)) continue;
  
      const newKey = parentKey ? `${key}` : key;
      const value = obj[key];
  
      // If value is a plain object, recurse
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        flattenJson(value, newKey, result, sep, parseStringified);
      }
      // If value is a stringified JSON and parsing is enabled
      else if (parseStringified && typeof value === 'string') {
        try {
          const parsed = JSON.parse(value);
          if (parsed && typeof parsed === 'object') {
            flattenJson(parsed, newKey, result, sep, parseStringified);
          } else {
            result[newKey] = parsed;
          }
        } catch (e) {
          result[newKey] = value;
        }
      }
      // Otherwise assign directly
      else {
        result[newKey] = value;
      }
    }
    return result;
  }
  