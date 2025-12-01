require('dotenv').config(); // Carrega as variáveis de ambiente do arquivo .env
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const leadRoutes = require('./routes/leads');
const authRoutes = require('./routes/auth');
const campaignRoutes = require('./routes/campaigns'); // Adiciona as rotas de campanhas

const app = express();
const port = 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Conectar ao MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Conectado ao MongoDB Atlas!'))
.catch(err => console.error('Erro ao conectar ao MongoDB:', err));

// Rotas
app.use('/api/leads', leadRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/campaigns', campaignRoutes); // Registra as rotas de campanhas


// Rota de teste
app.get('/', (req, res) => {
  res.send('Olá! O servidor do back-end está funcionando!');
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
