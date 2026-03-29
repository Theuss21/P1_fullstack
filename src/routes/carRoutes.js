const express = require("express");
const router = express.Router();
const carController = require("../controllers/carController");


//GET
router.get("/cars", carController.listCars);

//GET BY ID
router.get("/cars/:id", carController.getCar);

router.post("/cars", carController.createCar);

router.put("/cars/:id", carController.updateCar);

router.delete("/cars/:id", carController.deleteCar);

module.exports = router;