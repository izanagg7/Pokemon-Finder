# Pokemon Finder

## Project Description

Pokemon Finder is a interactive web application designed for
Pokemon fans who want to discover Pokemon, explore their
statistics, along with saving their favorite Pokemon to a shared
collection.

Users can search for Pokemon by name or Pokedex number,
view their official artwork, types, abilities, and base
statistics through interactive charts. Users can also add
and remove Pokemon from a shared favorites collection
stored in a Supabase database.

This project was developed for the INST377 final group
project at the University of Maryland.

## Developers

- Izana Gideon
- Muhammad Aziz

## Application Features

- Search for Pokemon by name or Pokedex number.
- Display Pokemon images, types, and the abilities.
- Visualize base statistics using the interactive bar charts.
- Add Pokemon to a shared favorites collection.
- Remove Pokemon from the favorites collection.
- Prevent duplicate favorites.
- Display interactive success and error notifications.
- Support desktop and mobile screen sizes.

## Target Browsers

The application is designed for the following browsers:

- Google Chrome
- Safari
- Mozilla Firefox
- Microsoft Edge
- Safari on iOS
- Google Chrome on Android

## Technologies Used

### Frontend

- HTML
- CSS
- JavaScript
- Chart.js
- SweetAlert2

### Backend

- Node.js
- Express.js
- Supabase
- PokeAPI
- dotenv

### Deployment

- GitHub
- Vercel

## Developer Manual

For detailed installation instructions, server setup,
application testing, API documentation, known limitations,
and future development plans, see the Developer Manual.

[View Developer Manual](docs/developer-manual.md)

---

# Developer Manual

## Installation

1. Clone the project repository.
2. Install Node.js version 22 or later.
3. Open the project folder in the terminal.
4. Run the npm install.
5. Create a .env file containing SUPABASE_URL and SUPABASE_KEY.
6. Configure the favorites table in Supabase.

## Running the Application

Run the following command:

    npm start

Open http://localhost:3000 in a web browser.

## Application Testing

Test the following functionality:

- Search for the Pokemon by name and number.
- Search for an invalid Pokemon.
- Verify that the statistics chart appears.
- Add a Pokemon to favorites.
- Refresh the page to verify data persistence.
- Attempt to add a duplicate favorite.
- Remove a Pokemon from favorites.
- Verify navigation and responsive layouts.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/pokemon/:name | Retrieve Pokemon information |
| GET | /api/favorites | Retrieve saved Pokemon |
| POST | /api/favorites | Save a Pokemon |
| DELETE | /api/favorites/:id | Remove a saved Pokemon |

## Known Limitations

- Favorites are shared among all of the users.
- Individual user accounts are not supported.
- Pokemon information depends on PokeAPI availability.
- An internet connection is required.
- Visitors can remove Pokemon from the shared collection.

## Future Development

- Implement individual user accounts.
- Create personalized favorites collections.
- Add advanced Pokemon filtering.
- Allow users to compare the Pokemon statistics.
- Add pagination and browsing functionality.
- Improve accessibility and automated testing.

For additional technical details, see the full
[Developer Manual](docs/developer-manual.md).




















