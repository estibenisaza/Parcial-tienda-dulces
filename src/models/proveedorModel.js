import Proveedor from "./schemas/Proveedor.js";

export const getAll = async () => {
  return await Proveedor.find();
};

export const getById = async (id) => {
  return await Proveedor.findById(id);
};

export const create = async (data) => {
  return await Proveedor.create(data);
};

export const update = async (
  id,
  data
) => {

  return await Proveedor.findByIdAndUpdate(
    id,
    data,
    { new: true }
  );

};

export const remove = async (id) => {

  return await Proveedor.findByIdAndDelete(id);

};