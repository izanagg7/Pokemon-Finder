
# Pokemon Finder - Developer Manual

## 1. Overview

Pokemon Finder is a full-stack web application that
retrieves Pokemon information from the PokeAPI and stores
shared favorites using Supabase.

The frontend communicates with an Express.js backend
through the JavaScript Fetch API. The backend manages
external API requests and database operations.

## 2. System Requirements

- Node.js version 22 or later
- npm
- Git
- Supabase account
- Internet connection
- Modern web browser

Visual Studio Code is recommended for development.

## 3. Installation Instructions

Clone the project from its GitHub repository or download
the repository as a ZIP file.

Navigate to the Pokemon-Finder directory:

    cd Pokemon-Finder

Install the required dependencies:

    npm install

## 4. Environment Variables

Create a file named .env in the root directory.

Add the following environment variables:

    SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
    SUPABASE_KEY=YOUR_SUPABASE_SECRET_KEY

Replace the placeholder values with credentials from
your Supabase project.

The .env file must not be uploaded to GitHub because
it contains the confidential database credentials.

## 5. Database Configuration

Create a Supabase project and open the SQL Editor.

Run the following SQL commands for a new database:

    CREATE TABLE favorites (
        id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        pokemon_id INTEGER NOT NULL UNIQUE,
        name TEXT NOT NULL,
        image_url TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW()
    );

    ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

    GRANT SELECT, INSERT, DELETE
    ON TABLE public.favorites
    TO service_role;

The favorites table contains the following columns:

| Column | Data Type | Purpose |
| --- | --- | --- |
| id | BIGINT | Unique database record ID |
| pokemon_id | INTEGER | Unique Pokemon ID |
| name | TEXT | Pokemon name |
| image_url | TEXT | Pokemon image URL |
| created_at | TIMESTAMPTZ | Date and time saved |

The unique constraint on pokemon_id prevents duplicate
Pokemon from being added to the favorites collection.

## 6. Running the Application

Start the local development server:

    npm start

The application will run on port 3000.

Open the following address in a web browser:

    http://localhost:3000

Nodemon is used to restart the development server when the
watched project files are modified.

## 7. Project Structure

    Pokemon-Finder/
    |-- docs/
    |   |-- developer-manual.md
    |-- public/
    |   |-- index.html
    |   |-- about.html
    |   |-- finder.html
    |   |-- help.html
    |   |-- style.css
    |   |-- finder.js
    |-- .env
    |-- .gitignore
    |-- index.js
    |-- package.json
    |-- package-lock.json
    |-- vercel.json
    |-- README.md

## 8. Frontend Architecture

The frontend consists of four HTML pages.

- Home: Introduces the application and its features.
- About: Describes the project, developers, and technologies.
- Finder: Allows users to search, view, save, and remove Pokemon.
- Help: Provides instructions and frequently asked questions.

The style.css file provides responsive styling across
the application.

The finder.js file handles user interactions, API
requests, chart creation, and favorites management.

## 9. JavaScript Libraries

### Chart.js

Chart.js displays the Pokemon base statistics using a
horizontal bar chart.

The statistics include:

- HP
- Attack
- Defense
- Special Attack
- Special Defense
- Speed

### SweetAlert2

SweetAlert2 provides interactive notifications for:

- Invalid Pokemon searches
- Successful saves
- Duplicate favorites
- Removal confirmations
- Application errors

## 10. Backend Architecture

The index.js file contains the Express.js server.

The backend is responsible for:

- Serving static frontend files.
- Retrieving Pokemon information from PokeAPI.
- Retrieving favorites from Supabase.
- Adding favorites to Supabase.
- Removing favorites from Supabase.
- Validating incoming requests.
- Handling application errors.

All four frontend Fetch API operations communicate
with the Express backend.

## 11. API Documentation

### GET /api/pokemon/:name

Retrieves Pokemon information from PokeAPI.

The name parameter accepts a Pokemon name or number.

Example:

    GET /api/pokemon/pikachu

Successful response: HTTP 200

Error responses:

- 404: Pokemon not found.
- 502: External API request failed.
- 500: Unable to retrieve Pokemon.

### GET /api/favorites

Retrieves all Pokemon stored in the favorites table.

Example:

    GET /api/favorites

Successful response: HTTP 200

An empty database returns an empty JSON array.

Error response:

- 500: Unable to retrieve favorites.

### POST /api/favorites

Adds the Pokemon to the favorites collection.

Example JSON request body:

    {
        "pokemon_id": 25,
        "name": "pikachu",
        "image_url": "https://example.com/pikachu.png"
    }

The image URL above is an illustrative placeholder.
The frontend supplies the actual Pokemon image URL.

Successful response: HTTP 201

Error responses:

- 400: Invalid Pokemon information.
- 409: Pokemon is already saved.
- 500: Unable to save Pokemon.

### DELETE /api/favorites/:id

Removes a Pokemon from the favorites collection.

The id parameter represents the database record ID,
not the Pokemon's Pokedex number.

Example:

    DELETE /api/favorites/1

Successful response: HTTP 200

Error responses:

- 400: Invalid favorite ID.
- 500: Unable to remove Pokemon.

## 12. Application Testing

The application can be tested manually using a web
browser and the Supabase Table Editor.

| Test | Expected Result |
| --- | --- |
| Search Pikachu | Pikachu information appears |
| Search number 6 | Charizard information appears |
| Search notapokemon | Error notification appears |
| View statistics | Chart displays base statistics |
| Save Pokemon | Pokemon appears in favorites |
| Refresh page | Saved Pokemon remains visible |
| Save duplicate | Duplicate warning appears |
| Remove favorite | Pokemon is removed |
| GET /api/favorites | Returns JSON array |
| Navigation | All four pages load |
| Mobile layout | Content adjusts to screen size |

Backend API endpoints can also be tested using
Insomnia or curl.

Automated tests are not currently included.

## 13. Deployment

The application is designed to be deployed using Vercel.

1. Upload the project to a public GitHub repository.
2. Import the repository into Vercel.
3. Configure SUPABASE_URL and SUPABASE_KEY as environment
   variables in the Vercel project settings.
4. Deploy the application.
5. Test the deployed website and its API endpoints.

Never upload the .env file to the public repository.

## 14. Known Bugs and Limitations

- Favorites are shared across all visitors.
- Individual authentication is not implemented.
- Any visitor can add or remove shared favorites.
- Pokemon information depends on PokeAPI availability.
- The application requires an internet connection.
- Some Pokemon may not have official artwork available.
- Advanced search filters are not currently supported.

## 15. Future Development Roadmap

Future developers could improve the application by:

- Adding user registration and authentication.
- Creating individual favorites collections.
- Implementing Pokemon type and generation filters.
- Adding side-by-side Pokemon comparisons.
- Adding pagination and Pokemon browsing.
- Improving accessibility and mobile usability.
- Implementing automated frontend and backend tests.
- Adding request rate limiting and stronger validation.

## 16. External Resources

- PokeAPI: https://pokeapi.co/
- Supabase: https://supabase.com/
- Chart.js: https://www.chartjs.org/
- SweetAlert2: https://sweetalert2.github.io/
- Express.js: https://expressjs.com/
- Vercel: https://vercel.com/



















