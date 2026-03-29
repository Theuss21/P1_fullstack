const carRepository = require('../repositories/carRepository');
//Listar

async function listCars(req, res) {
    try {
        const cars = await carRepository.getAllCars();
        res.json(cars);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erro ao listar carros" });
    }
}


//Buscar por ID
async function getCar(req, res) {
    try {
        const car = await carRepository.getCarById(req.params.id);

        if (!car) {
            return res.status(404).json({ error: "Carro não encontrado" });
        }

        res.json(car);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erro ao buscar carro" });
    }
}


//POST
async function createCar(req, res) {
    try {
        const { modelo, marca, ano } = req.body;

        const id = await carRepository.createCar(modelo, marca, ano);

        res.status(201).json({ id, modelo, marca, ano });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erro ao criar carro" });
    }
}


//PUT
async function updateCar(req, res) {
    try {
        const { id } = req.params;
        const { modelo, marca, ano } = req.body;

        await carRepository.updateCar(id, modelo, marca, ano);

        res.json({ message: "Carro atualizado com sucesso" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erro ao atualizar carro" });
    }
}


//DELETE
async function deleteCar(req, res) {
    try {
        const { id } = req.params;

        await carRepository.deleteCar(id);

        res.status(204).send();
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erro ao deletar carro" });
    }
}


module.exports = {
    listCars,
    getCar,
    createCar,
    updateCar,
    deleteCar
};