import {
  getAllMaterialsModel,
  getMaterialByIdModel,
  createMaterialModel,
  deleteMaterialModel
} from '../models/materials.model.js';

export const getAllMaterialsService = async () => {
  return await getAllMaterialsModel();
};

export const getMaterialByIdService = async (id) => {
  return await getMaterialByIdModel(id);
};

export const createMaterialService = async (materialData) => {
  return await createMaterialModel(materialData);
};

export const deleteMaterialService = async (id) => {
  return await deleteMaterialModel(id);
};