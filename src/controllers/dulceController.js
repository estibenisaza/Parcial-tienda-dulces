import * as Dulce from "../models/dulceModel.js";

import { ResumenTienda } from "../models/ResumenTienda.js";

export const getDulces = async (
  req,
  res
) => {

  try {

    const data = await Dulce.getAll();

    res.status(200).json(data);

  } catch (error) {

    res.status(400).json({
      error: error.message
    });

  }

};

export const getDulce = async (
  req,
  res
) => {

  try {

    const data = await Dulce.getById(
      req.params.id
    );

    if (!data) {

      return res.status(404).json({
        error: "Dulce no encontrado"
      });

    }

    res.status(200).json(data);

  } catch (error) {

    res.status(400).json({
      error: error.message
    });

  }

};

export const createDulce = async (
  req,
  res
) => {

  try {

    const data = await Dulce.create(
      req.body
    );

    res.status(201).json(data);

  } catch (error) {

    res.status(400).json({
      error: error.message
    });

  }

};

export const updateDulce = async (
  req,
  res
) => {

  try {

    const data = await Dulce.update(
      req.params.id,
      req.body
    );

    if (!data) {

      return res.status(404).json({
        error: "Dulce no encontrado"
      });

    }

    res.status(200).json(data);

  } catch (error) {

    res.status(400).json({
      error: error.message
    });

  }

};

export const deleteDulce = async (
  req,
  res
) => {

  try {

    const data = await Dulce.remove(
      req.params.id
    );

    if (!data) {

      return res.status(404).json({
        error: "Dulce no encontrado"
      });

    }

    res.status(200).json({
      mensaje: "Dulce eliminado"
    });

  } catch (error) {

    res.status(400).json({
      error: error.message
    });

  }

};

export const getResumen = async (
  req,
  res
) => {

  try {

    const dulces = await Dulce.getAll();

    const resumen = new ResumenTienda(
      dulces
    );

    res.status(200).json({

      totalDulces: dulces.length,

      stockTotal:
        resumen.getTotalStock(),

      masEconomico:
        resumen.getMasEconomico(),

      masCostoso:
        resumen.getMasCostoso()

    });

  } catch (error) {

    res.status(400).json({
      error: error.message
    });

  }

};