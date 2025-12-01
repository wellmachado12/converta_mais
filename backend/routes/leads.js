const express = require('express');
const router = express.Router();
const Lead = require('../models/Lead');

// Get all leads
router.get('/', async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 }); // Ordenar pelos mais recentes
    res.json(leads);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get lead by ID
router.get('/:id', async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) {
      return res.status(404).json({ message: 'Lead não encontrado' });
    }
    res.json(lead);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create a new lead
router.post('/', async (req, res) => {
  // Validação dos campos obrigatórios
  if (!req.body.name || !req.body.email || !req.body.phone) {
    return res.status(400).json({ 
      message: 'Campos obrigatórios: name, email e phone' 
    });
  }

  // Validação de email
  const emailRegex = /\S+@\S+\.\S+/;
  if (!emailRegex.test(req.body.email)) {
    return res.status(400).json({ message: 'Email inválido' });
  }

  const lead = new Lead({
    campaign: req.body.campaign || '',
    status: req.body.status || 'Em processo',
    temperature: req.body.temperature || 'Morno',
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    origin: req.body.origin || '',
    registeredAt: req.body.registeredAt || new Date(),
    convertedAt: req.body.convertedAt || null,
    createdAt: req.body.createdAt || new Date()
  });

  try {
    const newLead = await lead.save();
    res.status(201).json(newLead);
  } catch (err) {
    // Erro de duplicação (email único, por exemplo)
    if (err.code === 11000) {
      return res.status(400).json({ 
        message: 'Já existe um lead com este email' 
      });
    }
    res.status(400).json({ message: err.message });
  }
});

// Update a lead
router.put('/:id', async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    
    if (!lead) {
      return res.status(404).json({ message: 'Lead não encontrado' });
    }

    // Validação de email se fornecido
    if (req.body.email) {
      const emailRegex = /\S+@\S+\.\S+/;
      if (!emailRegex.test(req.body.email)) {
        return res.status(400).json({ message: 'Email inválido' });
      }
    }

    // Atualizar campos
    if (req.body.campaign !== undefined) lead.campaign = req.body.campaign;
    if (req.body.status !== undefined) lead.status = req.body.status;
    if (req.body.temperature !== undefined) lead.temperature = req.body.temperature;
    if (req.body.name !== undefined) lead.name = req.body.name;
    if (req.body.email !== undefined) lead.email = req.body.email;
    if (req.body.phone !== undefined) lead.phone = req.body.phone;
    if (req.body.origin !== undefined) lead.origin = req.body.origin;
    if (req.body.registeredAt !== undefined) lead.registeredAt = req.body.registeredAt;
    if (req.body.convertedAt !== undefined) lead.convertedAt = req.body.convertedAt;
    
    lead.updatedAt = new Date();

    const updatedLead = await lead.save();
    res.json(updatedLead);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ 
        message: 'Já existe um lead com este email' 
      });
    }
    res.status(400).json({ message: err.message });
  }
});

// Delete a lead
router.delete('/:id', async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    
    if (!lead) {
      return res.status(404).json({ message: 'Lead não encontrado' });
    }

    await lead.deleteOne();
    res.json({ message: 'Lead deletado com sucesso', id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get leads by status
router.get('/filter/status/:status', async (req, res) => {
  try {
    const leads = await Lead.find({ status: req.params.status }).sort({ createdAt: -1 });
    res.json(leads);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get leads by campaign
router.get('/filter/campaign/:campaign', async (req, res) => {
  try {
    const leads = await Lead.find({ campaign: req.params.campaign }).sort({ createdAt: -1 });
    res.json(leads);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get leads statistics
router.get('/stats/overview', async (req, res) => {
  try {
    const total = await Lead.countDocuments();
    const converted = await Lead.countDocuments({ status: 'Convertido' });
    const lost = await Lead.countDocuments({ status: 'Perdido' });
    const inProcess = await Lead.countDocuments({ status: 'Em processo' });
    
    // Leads dos últimos 7 dias
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recent = await Lead.countDocuments({ 
      createdAt: { $gte: sevenDaysAgo } 
    });

    // Por temperatura
    const hot = await Lead.countDocuments({ temperature: 'Quente' });
    const warm = await Lead.countDocuments({ temperature: 'Morno' });
    const cold = await Lead.countDocuments({ temperature: 'Frio' });

    res.json({
      total,
      converted,
      lost,
      inProcess,
      recent,
      temperature: {
        hot,
        warm,
        cold
      },
      conversionRate: total > 0 ? ((converted / total) * 100).toFixed(2) : 0
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


module.exports = router;