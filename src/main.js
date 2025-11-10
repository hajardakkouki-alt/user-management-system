import { UserManager } from './models/UserManager.js';
import { UIManager } from './ui/UIManager.js';
import { api } from './services/api.js';
import { Toast } from './ui/Toast.js';

class App {
    constructor() {
        this.userManager = new UserManager();
        this.uiManager = null;
    }

    async init() {
        try {
            // Try to load initial data from JSON
            const data = await api.get('./data.json');
            await this.userManager.seedUsers(data.users);
            
            // Initialize UI Manager
            this.uiManager = new UIManager(this.userManager);
            this.uiManager.render();
            
            Toast.info('User Management System loaded successfully!');
        } catch (error) {
            if (error.type === 'NETWORK') {
                Toast.info('Using local storage data only');
            } else {
                Toast.error('Failed to initialize app: ' + error.message);
            }
            
            // Still initialize UI even if network fails
            this.uiManager = new UIManager(this.userManager);
            this.uiManager.render();
        }
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new App();
    app.init();
});