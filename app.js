import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import hbs from 'hbs';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT;

app.set('view engine', 'hbs');
hbs.registerPartials(path.join(__dirname, 'views', 'partials'));

app.get('/',(request, response)=>{
    response.render('home',{
        nombre: 'jorge velez',
        titulo: 'curso de node'
    });
});

app.get('/generic', (req, res) => {
    res.render('generic', {
        titulo: 'Generic',
        nombre: 'jorge velez'
    });
});

app.get('/elements', (req, res) => {
    res.render('elements', {
        titulo: 'Elements',
        nombre: 'jorge velez'
    });
});

app.get('/hola',(request, response)=>{
    response.send('saludos programas desde /hola');
});

app.use(express.static('public'));

app.listen(port, ()=>{
    console.log("escuchando el puerto " + port);
});