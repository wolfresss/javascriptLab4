const express = require('express');
const router = express.Router();
const querystring = require('querystring');
const PagesController = require('../Controllers/PagesController');
const ApplicationsController = require('../Controllers/ApplicationsController');
const fetch = require('node-fetch');
// Strona g³ówna
router.get('/', PagesController.home);

// /nowy -> /serwer1
router.get('/nowy', (req, res) => res.redirect('/serwer1'));
router.get('/serwer1', (req, res) => res.send('<h1>Strona /serwer1</h1>'));

// /witaj?imie=xxx&nazwisko=yyy
router.get('/witaj', (req, res) => {
    const query = req.url.split('?')[1] || '';
    const params = querystring.parse(query);
    res.send(`witaj ${params.imie || ''} ${params.nazwisko || ''}`);
});

// /nowa i /stara
router.get('/nowa', (req, res) => {
    res.write('<h1>To jest strona NOWA</h1>');
    res.write('<p>Witaj na nowej stronie!</p>');
    res.end();
});

router.get('/stara', (req, res) => {
    res.write('<h1>To jest strona STARA</h1>');
    res.write('<p>To jest stara strona</p>');
    res.end();
});
// Co 1 sekundê klient pobiera dane JSON
router.get('/status', (req, res) => {
    const data = {
        time: new Date().toLocaleTimeString(),
        message: "Serwer dziala poprawnie!"
    };
    res.json(data);
});
router.get('/pogoda', async (req, res) => {
    try {
        const lat = 52.23;   // szerokoœæ geograficzna, np. Warszawa
        const lon = 21.01;   // d³ugoœæ geograficzna
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`B³¹d API: ${response.status}`);
        }
        const data = await response.json();

        // data.current_weather ma temperaturê i czas
        res.json({
            temperatura: data.current_weather.temperature,
            wiatr: data.current_weather.windspeed,
            czas: data.current_weather.time
        });
    } catch (err) {
        console.error('B³¹d pobierania pogody:', err);
        res.status(500).json({ error: err.message });
    }
});


// Formularz
router.post('/applications', ApplicationsController.store);

module.exports = router;
