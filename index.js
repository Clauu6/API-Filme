const express = require('express');
const path = require('path');

const app = express();
const PORT = 4000;

app.use(express.json());

// Servim interfața web (index.html și style.css)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/style.css', (req, res) => {
  res.sendFile(path.join(__dirname, 'style.css'));
});

// Datele API-ului (filme de război)
let filme = [
  {
    id: 1,
    titlu: 'Saving Private Ryan',
    an: 1998,
    regizor: 'Steven Spielberg',
    rating: 8.6,
    poster: 'https://m.media-amazon.com/images/M/MV5BZjhkMDM4MWItZTVjOC00ZDRhLThmYTAtM2I5NzBmNmNlMzI1XkEyXkFqcGdeQXVyNDYyMDk5MTU@._V1_.jpg'
  },
  {
    id: 2,
    titlu: '1917',
    an: 2019,
    regizor: 'Sam Mendes',
    rating: 8.2,
    poster: 'https://m.media-amazon.com/images/M/MV5BOTdmNTFjNDEtNzg0My00ZjkxLTg1ZDAtZTdkMDc2ZmFiNWQ1XkEyXkFqcGdeQXVyNTAzNzgwNTg@._V1_.jpg'
  },
  {
    id: 3,
    titlu: 'Hacksaw Ridge',
    an: 2016,
    regizor: 'Mel Gibson',
    rating: 8.1,
    poster: 'https://m.media-amazon.com/images/M/MV5BMjQ1NjM3MTUxNV5BMl5BanBnXkFtZTgwMDc5MTY5OTE@._V1_.jpg'
  },
  {
    id: 4,
    titlu: 'Dunkirk',
    an: 2017,
    regizor: 'Christopher Nolan',
    rating: 7.8,
    poster: 'https://m.media-amazon.com/images/M/MV5BN2YyZjQ0NTEtNzU5MS00NGZkLTg0MTEtYzJmMWY3MWRhZjM2XkEyXkFqcGdeQXVyMDA4NzMyOA@@._V1_.jpg'
  }
];

// 1. GET ALL
app.get('/api/filme', (req, res) => {
  const { an } = req.query;
  if (an) {
    return res.status(200).json(filme.filter(f => f.an === parseInt(an)));
  }
  res.status(200).json(filme);
});

// 2. GET BY ID
app.get('/api/filme/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const film = filme.find(f => f.id === id);
  if (!film) return res.status(404).json({ eroare: `Filmul cu ID-ul ${id} nu există.` });
  res.status(200).json(film);
});

// 3. POST
app.post('/api/filme', (req, res) => {
  const { titlu, an, regizor, rating, poster } = req.body;
  if (!titlu || !an || !regizor) {
    return res.status(400).json({ eroare: 'Titlu, an și regizor sunt obligatorii!' });
  }
  const nouId = filme.length > 0 ? Math.max(...filme.map(f => f.id)) + 1 : 1;
  const filmNou = {
    id: nouId,
    titlu,
    an: parseInt(an),
    regizor,
    rating: rating ? parseFloat(rating) : null,
    poster: poster || ''
  };
  filme.push(filmNou);
  res.status(201).json(filmNou);
});

// 4. PUT
app.put('/api/filme/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = filme.findIndex(f => f.id === id);
  if (index === -1) return res.status(404).json({ eroare: `Filmul cu ID-ul ${id} nu există.` });

  const { titlu, an, regizor, rating, poster } = req.body;
  if (!titlu || !an || !regizor) {
    return res.status(400).json({ eroare: 'Titlu, an și regizor sunt obligatorii!' });
  }

  filme[index] = {
    id,
    titlu,
    an: parseInt(an),
    regizor,
    rating: rating !== undefined ? parseFloat(rating) : filme[index].rating,
    poster: poster !== undefined ? poster : filme[index].poster
  };
  res.status(200).json(filme[index]);
});

// 5. DELETE
app.delete('/api/filme/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = filme.findIndex(f => f.id === id);
  if (index === -1) return res.status(404).json({ eroare: `Filmul cu ID-ul ${id} nu există.` });

  const filmSters = filme.splice(index, 1)[0];
  res.status(200).json({ mesaj: 'Filmul a fost șters.', film: filmSters });
});

const server = app.listen(PORT, () => {
  console.log(`Aplicația rulează la http://localhost:${PORT}`);
});

server.on('error', (err) => {
  console.error('Eroare la pornire:', err.message);
});