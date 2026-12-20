
# Pokemon Finder

## Project Description

Pokemon Finder is an interactive web application designed for
Pokemon fans who want to discover Pokemon, explore their
statistics, and save their favorite Pokemon to a shared
collection.

Users can search for Pokemon by name or Pokedex number,
view their official artwork, types, abilities, and base
statistics through interactive charts. Users can also add
and remove Pokemon from a shared favorites collection
stored in a Supabase database.

This project was developed for the INST377 final group
project at the University of Maryland.

## Project Links

- [Live Application](https://pokemon-finder-ruddy-five.vercel.app)
- [GitHub Repository](https://github.com/izanagg7/Pokemon-Finder)

## Developers

- Izana Gideon
- Muhammad Aziz

## Application Features

- Search for Pokemon by name or Pokedex number.
- Display Pokemon images, types, and abilities.
- Visualize base statistics using interactive bar charts.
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

1. Install Node.js version 22 or later.
2. Clone the project repository:

       git clone https://github.com/izanagg7/Pokemon-Finder.git

3. Navigate to the project directory:

       cd Pokemon-Finder

4. Install the required dependencies:

       npm install

5. Create a .env file containing:

       SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
       SUPABASE_KEY=YOUR_SUPABASE_SECRET_KEY

6. Configure the favorites table in Supabase by following
   the instructions in the full Developer Manual.

Never upload the .env file or expose database credentials
in the public GitHub repository.

## Running the Application

Run the following command:

    npm start

Open http://localhost:3000 in a web browser.

## Application Testing

The following functionality was manually tested on the
deployed Vercel application:

| Test | Result |
| --- | --- |
| Search for Pokemon by name | Passed |
| Search for Pokemon by Pokedex number | Passed |
| Display Pokemon statistics chart | Passed |
| Save Pokemon to favorites | Passed |
| Retrieve saved favorites | Passed |
| Verify persistence after refreshing | Passed |
| Prevent duplicate favorites | Passed |
| Remove Pokemon from favorites | Passed |
| Handle invalid Pokemon searches | Passed |

Additional testing should include navigation, responsive
layouts, and compatibility across all target browsers.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/pokemon/:name | Retrieve Pokemon information |
| GET | /api/favorites | Retrieve saved Pokemon |
| POST | /api/favorites | Save a Pokemon |
| DELETE | /api/favorites/:id | Remove a saved Pokemon |

All frontend Fetch API requests communicate with the
Express.js backend. The backend communicates with
PokeAPI and Supabase to retrieve and manage data.

## Known Limitations

- Favorites are shared among all users.
- Individual user accounts are not supported.
- Pokemon information depends on PokeAPI availability.
- An internet connection is required.
- Visitors can remove Pokemon from the shared collection.
- Advanced filtering is not currently supported.

## Future Development

- Implement individual user accounts.
- Create personalized favorites collections.
- Add advanced Pokemon filtering.
- Allow users to compare Pokemon statistics.
- Add pagination and browsing functionality.
- Improve accessibility and automated testing.
- Implement stronger request validation and rate limiting.

For additional technical details, see the full
[Developer Manual](docs/developer-manual.md).





















