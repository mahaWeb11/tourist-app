import { City } from "../models";

export const getAllCitiesService = async () => {
  return await City.findAll({
    order: [["name", "ASC"]],
  });
};

export const getCityByIdService = async (id: number) => {
  return await City.findByPk(id);
};
