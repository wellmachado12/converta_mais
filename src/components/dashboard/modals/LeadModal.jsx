import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import axios from 'axios'
import { toast } from 'react-toastify'
import BaseModal from './BaseModal'
import Input from '../generic_elements/DefaultDashboardInput'
import HeaderButton from '../buttons/HeaderButton'
import OutlineDropdown from '../generic_elements/OutlineDropdown'

const API_URL = import.meta?.env?.VITE_API_URL || 'http://localhost:5000'

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

const RowGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`

const RowGrid3Col = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 12px;
`

const FieldLabel = styled.label`
  font-size: 0.875em;
  color: var(--color-white-1);
  font-weight: var(--font-weight-medium);
`

const formatDateForInput = (dateStr) => {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  const tzOffset = d.getTimezoneOffset() * 60000
  const localISO = new Date(d - tzOffset).toISOString().slice(0, 10)
  return localISO
}

const LeadModal = ({ isOpen, setIsOpen, title, subtitle, data = {}, type = 'create', onSuccess }) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [campaign, setCampaign] = useState('')
  const [status, setStatus] = useState('Em processo')
  const [temperature, setTemperature] = useState('Morno')
  const [origin, setOrigin] = useState('')
  const [registeredAt, setRegisteredAt] = useState('')
  const [convertedAt, setConvertedAt] = useState('')
  const [loading, setLoading] = useState(false)
  const [campaigns, setCampaigns] = useState([])

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const token = localStorage.getItem('token')
        const response = await axios.get(`${API_URL}/api/campaigns`, { headers: { 'x-auth-token': token } })
        setCampaigns(response.data.map(c => c.name))
      } catch (error) {
        console.error('Failed to fetch campaigns', error)
      }
    }
    if (isOpen) {
        fetchCampaigns()
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    if (type === 'edit' || type === 'view') {
      setName(data.name || '')
      setEmail(data.email || '')
      setPhone(data.phone || '')
      setCampaign(data.campaign || '')
      setStatus(data.status || 'Em processo')
      setTemperature(data.temperature || 'Morno')
      setOrigin(data.origin || '')
      setRegisteredAt(formatDateForInput(data.registeredAt))
      setConvertedAt(formatDateForInput(data.convertedAt))
    } else {
      setName('')
      setEmail('')
      setPhone('')
      setCampaign('')
      setStatus('Em processo')
      setTemperature('Morno')
      setOrigin('')
      setRegisteredAt('')
      setConvertedAt('')
    }
  }, [isOpen, data, type])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (type === 'view') {
      setIsOpen(false)
      return
    }
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      const payload = {
        name,
        email,
        phone,
        campaign,
        status,
        temperature,
        origin,
        registeredAt: registeredAt || undefined,
        convertedAt: convertedAt || undefined,
      }

      let response
      if (type === 'create') {
        response = await axios.post(`${API_URL}/api/leads`, payload, { headers: { 'x-auth-token': token } })
      } else {
        const id = data._id || data.id
        response = await axios.put(`${API_URL}/api/leads/${id}`, payload, { headers: { 'x-auth-token': token } })
      }

      toast.success('Lead salvo com sucesso!')
      setIsOpen(false)
      if (onSuccess) onSuccess(response.data)
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Erro ao salvar lead'
      toast.error(message)
      console.error('Lead save error', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <BaseModal isOpen={isOpen} setIsOpen={setIsOpen} title={title} subtitle={subtitle}>
      <Form onSubmit={handleSubmit}>
        <RowGrid3Col>
            <div>
                <FieldLabel>Campanha</FieldLabel>
                <OutlineDropdown placeholder='Campanha' options={campaigns} onSelect={v => setCampaign(v)} selectedOption={campaign} disabled={type === 'view'} />
            </div>
            <div>
                <FieldLabel>Status</FieldLabel>
                <OutlineDropdown placeholder={status} options={["Em processo","Convertido","Perdido"]} onSelect={v => setStatus(v)} selectedOption={status} disabled={type === 'view'} />
            </div>
            <div>
                <FieldLabel>Temperatura</FieldLabel>
                <OutlineDropdown placeholder={temperature} options={["Quente","Morno","Frio"]} onSelect={v => setTemperature(v)} selectedOption={temperature} disabled={type === 'view'} />
            </div>
        </RowGrid3Col>
        <RowGrid>
          <div>
            <FieldLabel>Nome</FieldLabel>
            <Input placeholder="Ex: João Gomes..." value={name} onChange={e => setName(e.target.value)} required disabled={type === 'view'} />
          </div>
          <div>
            <FieldLabel>E-mail</FieldLabel>
            <Input placeholder="Ex: joao@example.com" value={email} onChange={e => setEmail(e.target.value)} required disabled={type === 'view'} />
          </div>
        </RowGrid>
        <RowGrid>
          <div>
            <FieldLabel>Telefone</FieldLabel>
            <Input placeholder="Ex: 53 99102-8677" value={phone} onChange={e => setPhone(e.target.value)} required disabled={type === 'view'} />
          </div>
          <div>
            <FieldLabel>Origem</FieldLabel>
            <Input placeholder="Ex: Site" value={origin} onChange={e => setOrigin(e.target.value)} disabled={type === 'view'} />
          </div>
        </RowGrid>
        <RowGrid>
          <div>
            <FieldLabel>Data de entrada</FieldLabel>
            <Input type="date" value={registeredAt} onChange={e => setRegisteredAt(e.target.value)} disabled={type === 'view'} />
          </div>
          <div>
            <FieldLabel>Data de Conversão</FieldLabel>
            <Input type="date" value={convertedAt} onChange={e => setConvertedAt(e.target.value)} disabled={type === 'view'} />
          </div>
        </RowGrid>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <HeaderButton type='submit' disabled={loading}>{type === 'view' ? 'Fechar' : (type === 'create' ? 'Adicionar' : 'Salvar')}</HeaderButton>
        </div>
      </Form>
    </BaseModal>
  )
}

export default LeadModal
