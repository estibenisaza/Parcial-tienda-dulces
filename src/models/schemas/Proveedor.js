import mongoose from "mongoose";

const proveedorSchema = new mongoose.Schema({

  nombre: {
    type: String,
    required: true
  },

  telefono: String,

  ciudad: String

}, {
  timestamps: true
});

export default mongoose.model(
  "Proveedor",
  proveedorSchema
);