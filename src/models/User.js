import { ValidationError } from '../utils/errors.js';

export class User {
    #id;
    #name;
    #email;
    #age;

    constructor({ id, name, email, age }) {
        this.#id = id;
        this.#name = name;
        this.#email = email;
        this.#age = age;
        this.validate();
    }

    validate() {
        if (!this.#id || !Number.isInteger(this.#id) || this.#id <= 0) {
            throw new ValidationError('ID must be a positive integer');
        }

        if (!this.#name || this.#name.trim().length < 2) {
            throw new ValidationError('Name must be at least 2 characters long');
        }

        if (!this.#email || !this.#email.includes('@') || !this.#email.includes('.')) {
            throw new ValidationError('Email must contain @ and .');
        }

        if (!this.#age || this.#age < 1 || this.#age > 120) {
            throw new ValidationError('Age must be between 1 and 120');
        }
    }

    update(data) {
        if (data.name !== undefined) this.#name = data.name;
        if (data.email !== undefined) this.#email = data.email;
        if (data.age !== undefined) this.#age = data.age;
        this.validate();
    }

    toJSON() {
        return {
            id: this.#id,
            name: this.#name,
            email: this.#email,
            age: this.#age
        };
    }

    // Getters
    get id() { return this.#id; }
    get name() { return this.#name; }
    get email() { return this.#email; }
    get age() { return this.#age; }
}