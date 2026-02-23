# Luxury Real Estate Website

This project is a luxury real estate website targeted towards investors. It features a user-friendly interface with a focus on luxury properties, email verification, and phone number opt-in for accessing detailed property specifications.

## Project Structure

The project is organized into two main directories: `src/backend` for the server-side application and `src/frontend` for the client-side application.

### Backend

- **app.js**: Main entry point for the backend application, setting up the Express server, middleware, and routes.
- **controllers**: Contains controllers for handling authentication, property management, and user data.
  - `authController.js`: Functions for user authentication (signup, login, email verification).
  - `propertyController.js`: Functions for managing properties (add, delete, edit).
  - `userController.js`: Functions for managing user data (retrieve info, handle opt-ins).
- **middleware**: Middleware functions for authentication and email verification.
  - `authMiddleware.js`: Protects routes requiring authentication.
  - `verifyMiddleware.js`: Verifies email addresses during signup.
- **models**: Defines schemas and models for properties and users.
  - `propertyModel.js`: Property schema and model.
  - `userModel.js`: User schema and model.
- **routes**: Exports routes for authentication, property management, and user management.
  - `authRoutes.js`: Authentication routes.
  - `propertyRoutes.js`: Property management routes.
  - `userRoutes.js`: User management routes.
- **services**: Contains services for external integrations.
  - `campaignCoreService.js`: Functions for integrating with the CampaignCore API.
  - `emailService.js`: Functions for sending verification emails and notifications.
  - `scraperService.js`: Functions for scraping property data.

### Frontend

- **admin**: Contains HTML pages for the admin panel and editor.
  - `editor.html`: GrapesJS editor for creating and editing content.
  - `panel.html`: Admin panel for managing properties and users.
- **css**: Stylesheets for the website.
  - `dark.css`: Styles for dark mode.
  - `light.css`: Styles for light mode.
  - `main.css`: Main styles for the silver and black luxury theme.
- **js**: JavaScript files for frontend functionality.
  - `admin.js`: Admin panel functionality.
  - `grapesjs-init.js`: Initializes the GrapesJS editor.
  - `theme.js`: Toggles between dark and light modes.
  - `verify.js`: Handles email verification functionality.
- **pages**: Contains HTML pages for the website.
  - `contact.html`: Contact form page.
  - `index.html`: Homepage.
  - `spec-sheet.html`: Spec sheet page requiring email verification.

### Environment Variables

The project includes an `.env` file for storing environment variables, including API keys for external services.

### Installation

1. Clone the repository.
2. Navigate to the project directory.
3. Install dependencies using `npm install`.
4. Create a `.env` file and add your API keys.
5. Start the backend server using `node src/backend/app.js`.
6. Open the frontend in your browser.

### Usage

- Users can sign up and verify their email to access the spec sheet.
- Admins can manage properties and users through the admin panel.
- The website supports dark and light modes for a better user experience.

### Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

### License

This project is licensed under the MIT License.