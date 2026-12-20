
const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');

const app = express();
const port = 3000;

dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

// Initialize Supabase
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

const supabase = supabaseClient.createClient(
    supabaseUrl, supabaseKey
);

// Home page
app.get('/', (req, res) => {
    res.sendFile('public/index.html', {
        root: __dirname
    });
});

// GET Pokemon from PokeAPI
app.get('/api/pokemon/:name', async (req, res) => {
    try {
        const name = req.params.name.toLowerCase().trim();

        const response = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(name)}`
        );

        if (response.status === 404) {
            return res.status(404).json({
                message: 'Pokemon not found'
            });
        }

        if (!response.ok) {
            return res.status(502).json({
                message: 'PokeAPI request failed'
            });
        }

        const data = await response.json();
        res.json(data);

    } catch (error) {
        console.error('PokeAPI error:', error.message);

        res.status(500).json({
            message: 'Unable to retrieve Pokemon'
        });
    }
});

// GET all favorites from Supabase
app.get('/api/favorites', async (req, res) => {
    const { data, error } = await supabase
        .from('favorites')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Supabase GET error:', error);

        return res.status(500).json({
            message: 'Unable to retrieve favorites'
        });
    }

    res.json(data);
});

// POST a Pokemon to favorites
app.post('/api/favorites', async (req, res) => {
    const { pokemon_id, name, image_url } = req.body;

    if (!Number.isInteger(pokemon_id) ||
        pokemon_id <= 0 ||
        typeof name !== 'string' ||
        !name.trim()) {

        return res.status(400).json({
            message: 'Invalid Pokemon information'
        });
    }

    const { data, error } = await supabase
        .from('favorites')
        .insert([{ pokemon_id, name, image_url }])
        .select();

    if (error) {
        console.error('Supabase POST error:', error);

        if (error.code === '23505') {
            return res.status(409).json({
                message: 'Pokemon is already saved'
            });
        }

        return res.status(500).json({
            message: 'Unable to save Pokemon'
        });
    }

    res.status(201).json(data);
});

// DELETE a Pokemon from favorites
app.delete('/api/favorites/:id', async (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
        return res.status(400).json({
            message: 'Invalid favorite ID'
        });
    }

    const { error } = await supabase
        .from('favorites')
        .delete()
        .eq('id', id);

    if (error) {
        console.error('Supabase DELETE error:', error);

        return res.status(500).json({
            message: 'Unable to remove Pokemon'
        });
    }

    res.json({
        message: 'Pokemon removed successfully'
    });
});

// Start local server
if (!process.env.VERCEL) {
    app.listen(port, () => {
        console.log(`App is available on port: ${port}`);
    });
}

module.exports = app;

