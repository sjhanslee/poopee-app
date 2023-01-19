export const getPlaceFullName = (name: string, areaName: string | null) => {
  return areaName ? `${name} - ${areaName}` : name;
};
