import { faker } from '@faker-js/faker';
import bcrypt from 'bcrypt';

// Encripta la contraseña "coder123" con bcrypt
const generateHashedPassword = async () => {
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash('coder123', salt);
};

// Genera un único usuario mock con formato Mongo
export const generateUser = async () => {
    const hashedPassword = await generateHashedPassword();
    return {
        _id: faker.database.mongodbObjectId(),
        first_name: faker.person.firstName(),
        last_name: faker.person.lastName(),
        email: faker.internet.email(),
        password: hashedPassword,
        role: faker.helpers.arrayElement(['user', 'admin']),
        pets: [],
        __v: 0,
    };
};

// Genera N usuarios mock en paralelo
export const generateUsers = async (quantity) => {
    const promises = Array.from({ length: quantity }, () => generateUser());
    return await Promise.all(promises);
};

// Genera un único pet mock con formato Mongo
export const generatePet = () => {
    const species = ['dog', 'cat', 'rabbit', 'bird', 'hamster'];
    return {
        _id: faker.database.mongodbObjectId(),
        name: faker.person.firstName(),
        specie: faker.helpers.arrayElement(species),
        birthDate: faker.date.past({ years: 10 }),
        adopted: false,
        owner: null,
        image: faker.image.urlLoremFlickr({ category: 'animals' }),
        __v: 0,
    };
};

// Genera N pets mock
export const generatePets = (quantity) => {
    return Array.from({ length: quantity }, () => generatePet());
};