import * as Categoria from "../models/categoriaModel.js";

export const getCategorias = async (
  req,
  res
) => {

  try {

    const data = await Categoria.getAll();

    res.status(200).json(data);

  } catch (error) {

    res.status(400).json({
      error: error.message
    });

  }

};

export const getCategoria = async (
  req,
  res
) => {

  try {

    const data = await Categoria.getById(
      req.params.id
    );

    if (!data) {

      return res.status(404).json({
        error: "Categoria no encontrada"
      });

    }

    res.status(200).json(data);

  } catch (error) {

    res.status(400).json({
      error: error.message
    });

  }

};

export const createCategoria = async (
  req,
  res
) => {

  try {

    const data = await Categoria.create(
      req.body
    );

    res.status(201).json(data);

  } catch (error) {

    res.status(400).json({
      error: error.message
    });

  }

};

export const updateCategoria = async (
  req,
  res
) => {

  try {

    const data = await Categoria.update(
      req.params.id,
      req.body
    );

    if (!data) {

      return res.status(404).json({
        error: "Categoria no encontrada"
      });

    }

    res.status(200).json(data);

  } catch (error) {

    res.status(400).json({
      error: error.message
    });

  }

};

export const deleteCategoria = async (
  req,
  res
) => {

  try {

    const data = await Categoria.remove(
      req.params.id
    );

    if (!data) {

      return res.status(404).json({
        error: "Categoria no encontrada"
      });

    }

    res.status(200).json({
      mensaje: "Categoria eliminada"
    });

  } catch (error) {

    res.status(400).json({
      error: error.message
    });

  }

};