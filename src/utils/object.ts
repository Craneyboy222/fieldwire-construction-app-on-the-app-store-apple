/* Object utilities */

export const deepClone = (obj: any): any => {
  return JSON.parse(JSON.stringify(obj));
};

export const mergeObjects = (target: any, source: any): any => {
  for (const key of Object.keys(source)) {
    if (source[key] instanceof Object) {
      Object.assign(source[key], mergeObjects(target[key], source[key]));
    }
  }
  Object.assign(target || {}, source);
  return target;
};

export const isEmptyObject = (obj: any): boolean => {
  return Object.keys(obj).length === 0 && obj.constructor === Object;
};