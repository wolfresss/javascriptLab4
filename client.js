const http = require('http');
//const https = require('https'); // dla stron https
http.get('http://example.com', res => {
    let data = '';

    console.log("STATUS CODE:", res.statusCode);

    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        console.log(" Pierwsze 300 znakow odpowiedzi ");
        console.log(data.slice(0, 300));
    });
}).on('error', err => {
    console.error("Blad klienta:", err.message);
});
