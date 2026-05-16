import Dulce from "./schemas/Dulce.js";

export const getAll = async () => {

  return await Dulce.find()
    .populate("categoria")
    .populate("proveedor");

};

export const getById = async (id) => {

  return await Dulce.findById(id)
    .populate("categoria")
    .populate("proveedor");

};

export const create = async (data) => {
  return await Dulce.create(data);
};

export const update = async (
  id,
  data
) => {

  return await Dulce.findByIdAndUpdate(
    id,
    data,
    { new: true }
  );

};

export const remove = async (id) => {

  return await Dulce.findByIdAndDelete(id);

};