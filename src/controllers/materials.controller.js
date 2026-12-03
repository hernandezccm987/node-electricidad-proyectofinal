import {
  getAllMaterialsService,
  getMaterialByIdService,
  createMaterialService,
  deleteMaterialService
} from '../services/materials.service.js';

export const getAllMaterials = async (req, res) => {
  try {
    const materials = await getAllMaterialsService();
    res.status(200).json(materials);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el listado de materiales eléctricos' });
  }
};

export const getMaterialById = async (req, res) => {
  try {
    const { id } = req.params;
    const material = await getMaterialByIdService(id);
    if (!material) {
      return res.status(404).json({ error: 'Material no encontrado' });
    }
    res.status(200).json(material);
  } catch (error) {
    res.status(500).json({ error: 'Error al consultar el material' });
  }
};

export const createMaterial = async (req, res) => {
  try {
    const { name, brand, price, stock } = req.body;
    if (!name || !brand || price === undefined || stock === undefined) {
      return res.status(400).json({ error: 'Faltan datos obligatorios: name, brand, price y stock' });
    }
    const newMaterial = await createMaterialService({
      name,
      brand,
      price: Number(price),
      stock: Number(stock)
    });
    res.status(201).json(newMaterial);
  } catch (error) {
    res.status(500).json({ error: 'Error al registrar el material' });
  }
};

export const deleteMaterial = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await deleteMaterialService(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Material no encontrado' });
    }
    res.status(200).json({ message: 'Material eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el material' });
  }
};