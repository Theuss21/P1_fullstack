const db = require('../config/mysql');
const Car = require('../models/carModel');

//Listar
async function getAllCars() {
    const [rows] = await db.query('SELECT * FROM carros');

    return rows.map(
        row => new Car(row.id, row.modelo, row.marca, row.ano)
    );
};

//Buscar por ID
async function getCarById(id) {
    const [rows] = await db.query (
        'SELECT * FROM carros WHERE id = ?',
        [id]
    )
    if (!rows[0])
        return null

    const row = rows[0];

    return new Car(row.id, row.modelo, row.marca, row.ano);
};

// Criar um novo carro
async function createCar(modelo, marca, ano) {
    const [result] = await db.query(
        'INSERT INTO carros (modelo, marca, ano) VALUES (?, ?, ?)',
        [modelo, marca, ano]
    );
    return result.insertId; // Retorna o ID gerado no MySQL
}

// Atualizar um carro existente
async function updateCar(id, modelo, marca, ano) {
    await db.query(
        'UPDATE carros SET modelo = ?, marca = ?, ano = ? WHERE id = ?',
        [modelo, marca, ano, id]
    );
}

// Deletar um carro
async function deleteCar(id) {
    await db.query('DELETE FROM carros WHERE id = ?', [id]);
}

// Não esqueça de exportar as novas funções!
module.exports = {
    getAllCars,
    getCarById,
    createCar,
    updateCar,
    deleteCar
};

module.exports = {
    getAllCars,
    getCarById
};