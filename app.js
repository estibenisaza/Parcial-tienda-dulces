import express from "express";
import dotenv from "dotenv";

import connectMongo from "./src/config/mongoose.js";

import categoriaRoutes from "./src/routes/categorias.js";
import proveedorRoutes from "./src/routes/proveedores.js";
import dulceRoutes from "./src/routes/dulces.js";

dotenv.config();

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3500;

app.use("/api/categorias", categoriaRoutes);

app.use("/api/proveedores", proveedorRoutes);

app.use("/api/dulces", dulceRoutes);

const startServer = async () => {

  try {

    await connectMongo();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {

    console.log(error);

  }

};

startServer();