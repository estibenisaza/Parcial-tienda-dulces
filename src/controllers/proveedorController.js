import * as Proveedor from "../models/proveedorModel.js";

export const getProveedores = async (
  req,
  res
) => {

  try {

    const data = await Proveedor.getAll();

    res.status(200).json(data);

  } catch (error) {

    res.status(400).json({
      error: error.message
    });

  }

};

export const getProveedor = async (
  req,
  res
) => {

  try {

    const data = await Proveedor.getById(
      req.params.id
    );

    if (!data) {

      return res.status(404).json({
        error: "Proveedor no encontrado"
      });

    }

    res.status(200).json(data);

  } catch (error) {

    res.status(400).json({
      error: error.message
    });

  }

};

export const createProveedor = async (
  req,
  res
) => {

  try {

    const data = await Proveedor.create(
      req.body
    );

    res.status(201).json(data);

  } catch (error) {

    res.status(400).json({
      error: error.message
    });

  }

};

export const updateProveedor = async (
  req,
  res
) => {

  try {

    const data = await Proveedor.update(
      req.params.id,
      req.body
    );

    if (!data) {

      return res.status(404).json({
        error: "Proveedor no encontrado"
      });

    }

    res.status(200).json(data);

  } catch (error) {

    res.status(400).json({
      error: error.message
    });

  }

};

export const deleteProveedor = async (
  req,
  res
) => {

  try {

    const data = await Proveedor.remove(
      req.params.id
    );

    if (!data) {

      return res.status(404).json({
        error: "Proveedor no encontrado"
      });

    }

    res.status(200).json({
      mensaje: "Proveedor eliminado"
    });

  } catch (error) {

    res.status(400).json({
      error: error.message
    });

  }

};