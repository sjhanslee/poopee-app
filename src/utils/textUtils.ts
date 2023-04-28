export const getPlaceFullName = (name: string, areaName: string | null) => {
  // console.log('🟧 getPlaceFullName NAME:', name, 'AREA_NAME:', areaName, 'typeof AREA_NAME:', typeof areaName);
  return areaName ? `${name} - ${areaName}` : name;
};
