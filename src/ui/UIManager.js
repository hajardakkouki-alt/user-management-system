import { Toast } from './Toast.js';

export class UIManager {
    constructor(userManager) {
        this.userManager = userManager;
        this.form = document.getElementById('user-form');
        this.tableBody = document.querySelector('#users-table tbody');
        this.userIdInput = document.getElementById('user-id');
        this.nameInput = document.getElementById('name');
        this.emailInput = document.getElementById('email');
        this.ageInput = document.getElementById('age');
        this.submitBtn = document.getElementById('submit-btn');

        this.bindEvents();
    }

    bindEvents() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        this.tableBody.addEventListener('click', (e) => this.handleTableClick(e));
    }

    handleSubmit(e) {
        e.preventDefault();
        this.submitForm();
    }

    async submitForm() {
        try {
            const userData = {
                name: this.nameInput.value.trim(),
                email: this.emailInput.value.trim(),
                age: parseInt(this.ageInput.value)
            };

            const userId = this.userIdInput.value;
            if (userId) {
                await this.userManager.updateUser(parseInt(userId), userData);
                Toast.success('User updated successfully!');
            } else {
                await this.userManager.addUser(userData);
                Toast.success('User added successfully!');
            }

            this.clearForm();
            this.render();
        } catch (error) {
            Toast.error(error.message);
        }
    }

    handleTableClick(e) {
        const target = e.target;
        if (target.classList.contains('edit-btn')) {
            const id = parseInt(target.dataset.id);
            this.editUser(id);
        } else if (target.classList.contains('delete-btn')) {
            const id = parseInt(target.dataset.id);
            this.confirmDelete(id);
        }
    }

    editUser(id) {
        try {
            const user = this.userManager.getUser(id);
            this.userIdInput.value = user.id;
            this.nameInput.value = user.name;
            this.emailInput.value = user.email;
            this.ageInput.value = user.age;
            this.submitBtn.textContent = 'Update User';
            this.nameInput.focus();
        } catch (error) {
            Toast.error(error.message);
        }
    }

    async confirmDelete(id) {
        try {
            const user = this.userManager.getUser(id);
            if (confirm(`Are you sure you want to delete ${user.name}?`)) {
                await this.userManager.deleteUser(id);
                Toast.success('User deleted successfully!');
                this.render();
            }
        } catch (error) {
            Toast.error(error.message);
        }
    }

    clearForm() {
        this.form.reset();
        this.userIdInput.value = '';
        this.submitBtn.textContent = 'Add User';
    }

    render() {
        const users = this.userManager.getAll();
        this.tableBody.innerHTML = '';

        if (users.length === 0) {
            this.tableBody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center;">No users found</td>
                </tr>
            `;
            return;
        }

        users.forEach(user => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.age}</td>
                <td>
                    <button class="edit-btn" data-id="${user.id}">Edit</button>
                    <button class="delete-btn" data-id="${user.id}">Delete</button>
                </td>
            `;
            this.tableBody.appendChild(row);
        });
    }
}