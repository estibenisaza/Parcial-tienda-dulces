import mongoose from "mongoose";

const dulceSchema = new mongoose.Schema({

  nombre: {
    type: String,
    required: true
  },

  precio: {
    type: Number,
    required: true,
    min: 1
  },

  stock: {
    type: Number,
    default: 0
  },

  categoria: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Categoria"
  },

  proveedor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Proveedor"
  }

}, {
  timestamps: true
});

export default mongoose.model(
  "Dulce",
  dulceSchema
);