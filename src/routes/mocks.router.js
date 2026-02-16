import { Router } from 'express';
import { generateUsers, generatePets } from '../mocks/mocking.js';
import { usersService } from '../services/index.js';
import { petsService } from '../services/index.js';

const router = Router();

// ─────────────────────────────────────────────
// GET /api/mocks/mockingpets
// Genera 100 pets falsos (migrado del desafío 1)
// ─────────────────────────────────────────────
router.get('/mockingpets', (req, res) => {
    const quantity = 100;
    const pets = generatePets(quantity);
    res.status(200).json({
        status: 'success',
        payload: pets,
    });
});

// ─────────────────────────────────────────────
// GET /api/mocks/mockingusers
// Genera 50 usuarios falsos con formato Mongo
// ─────────────────────────────────────────────
router.get('/mockingusers', async (req, res) => {
    try {
        const users = await generateUsers(50);
        res.status(200).json({
            status: 'success',
            payload: users,
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message,
        });
    }
});

// ─────────────────────────────────────────────
// POST /api/mocks/generateData
// Body: { users: number, pets: number }
// Genera e inserta en la BD la cantidad indicada
// ─────────────────────────────────────────────
router.post('/generateData', async (req, res) => {
    try {
        const { users = 0, pets = 0 } = req.body;

        // Validación básica de parámetros
        if (
            typeof users !== 'number' || typeof pets !== 'number' ||
            users < 0 || pets < 0
        ) {
            return res.status(400).json({
                status: 'error',
                message: 'Los parámetros "users" y "pets" deben ser números positivos.',
            });
        }

        // Generar datos mock
        const mockUsers = await generateUsers(users);
        const mockPets = generatePets(pets);

        // Insertar usuarios en la BD
        const insertedUsers = await Promise.all(
            mockUsers.map((user) => usersService.create(user))
        );

        // Insertar pets en la BD
        const insertedPets = await Promise.all(
            mockPets.map((pet) => petsService.create(pet))
        );

        res.status(201).json({
            status: 'success',
            message: `Se insertaron ${insertedUsers.length} usuarios y ${insertedPets.length} mascotas en la base de datos.`,
            payload: {
                users: insertedUsers,
                pets: insertedPets,
            },
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message,
        });
    }
});

export default router;