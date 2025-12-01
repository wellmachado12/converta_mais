import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import { toast } from 'react-toastify';
import BaseModal from './BaseModal';
import Input from '../generic_elements/DefaultDashboardInput';
import HeaderButton from '../buttons/HeaderButton';
import OutlineDropdown from '../generic_elements/OutlineDropdown';

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 25px;
`;

const TopRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px 20px;
`;

const FormColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const FieldContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

const Textarea = styled.textarea`
    width: 100%;
    min-height: 80px;
    padding: 10px;
    border-radius: 8px;
    border: 1px solid var(--color-bg-menu-item-hover);
    background-color: var(--color-bg-card);
    color: var(--color-text-primary);
    font-family: var(--font-primary);
    resize: vertical;
    &::placeholder {
      color: var(--color-muted-white);
    }
    &:disabled {
        background-color: var(--color-bg-menu-item-hover); // Cor de fundo para modo de visualização
        cursor: not-allowed;
    }
`;

const FieldLabel = styled.label`
  font-size: 1em;
  color: var(--color-white-1);
  font-weight: var(--font-weight-bold);
`;

const formatDateForInput = (dateStr) => {
  if (!dateStr) return '';
  return new Date(dateStr).toISOString().split('T')[0];
};

const CampaignModal = ({ isOpen, setIsOpen, type, campaignData, refreshCampaigns }) => {
  const [name, setName] = useState('');
  const [status, setStatus] = useState('Ativa');
  const [category, setCategory] = useState('');
  const [conversionGoal, setConversionGoal] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [origin, setOrigin] = useState('');
  const [description, setDescription] = useState('');
  const [complement, setComplement] = useState('');

  const isViewMode = type === 'view';

  useEffect(() => {
    if (isOpen) {
        if ((type === 'edit' || type === 'view') && campaignData) {
            setName(campaignData.name || '');
            setStatus(campaignData.status || 'Ativa');
            setCategory(campaignData.category || '');
            setConversionGoal(campaignData.conversionGoal || '');
            setStartDate(formatDateForInput(campaignData.startDate));
            setEndDate(formatDateForInput(campaignData.endDate));
            setOrigin(campaignData.origin || '');
            setDescription(campaignData.description || '');
            setComplement(campaignData.complement || '');
        } else {
            setName('');
            setStatus('Ativa');
            setCategory('');
            setConversionGoal('');
            setStartDate('');
            setEndDate('');
            setOrigin('');
            setDescription('');
            setComplement('');
        }
    }
  }, [type, campaignData, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isViewMode) {
        setIsOpen(false);
        return;
    }

    const token = localStorage.getItem('token');
    const campaignPayload = {
      name,
      status,
      category,
      conversionGoal: Number(conversionGoal) || null,
      startDate,
      endDate,
      origin,
      description,
      complement,
    };

    if (!campaignPayload.startDate) delete campaignPayload.startDate;
    if (!campaignPayload.endDate) delete campaignPayload.endDate;

    try {
      if (type === 'edit') {
        await axios.put(
          `http://localhost:5000/api/campaigns/${campaignData._id}`,
          campaignPayload,
          { headers: { 'x-auth-token': token } }
        );
      } else {
        await axios.post('http://localhost:5000/api/campaigns', campaignPayload, {
          headers: { 'x-auth-token': token },
        });
      }
      // Ação sucedeu, dar feedback imediato ao usuário
      toast.success('Campanha salva com sucesso!');
      setIsOpen(false);
      
      // Tentar atualizar a tabela em segundo plano
      try {
        refreshCampaigns();
      } catch (refreshError) {
        console.error("Falha ao atualizar a tabela de campanhas:", refreshError);
        toast.info("Suas alterações foram salvas, mas a tabela não pôde ser atualizada automaticamente.");
      }

    } catch (err) {
      // Ação principal de salvar falhou
      const errorMessage = err.response?.data?.msg || 'Erro ao salvar campanha';
      toast.error(errorMessage);
      console.error('Erro ao salvar campanha:', errorMessage);
    }
  };

  const getTitle = () => {
      if (type === 'edit') return 'Editar Campanha';
      if (type === 'view') return 'Visualizar Campanha';
      return 'Cadastrar Campanha';
  }

  const getSubtitle = () => {
      if (type === 'edit') return 'Atualize os dados da sua campanha.';
      if (type === 'view') return 'Veja os detalhes da campanha.';
      return 'Cadastre uma nova campanha';
  }

  return (
    <BaseModal
      isOpen={isOpen}
      setIsOpen={setIsOpen}
      title={getTitle()}
      subtitle={getSubtitle()}
    >
      <Form onSubmit={handleSubmit}>
        <TopRow>
            <FieldContainer>
                <FieldLabel>Categoria</FieldLabel>
                <Input placeholder="Ex: Marketing Digital" value={category} onChange={e => setCategory(e.target.value)} disabled={isViewMode} />
            </FieldContainer>
            <FieldContainer>
                <FieldLabel>Status</FieldLabel>
                <OutlineDropdown options={['Ativa', 'Encerrada']} onSelect={setStatus} selectedOption={status} disabled={isViewMode} />
            </FieldContainer>
        </TopRow>

        <FormGrid>
          <FormColumn>
            <FieldContainer>
                <FieldLabel>Nome da Campanha</FieldLabel>
                <Input placeholder="Ex: Campanha de Verão" value={name} onChange={e => setName(e.target.value)} required disabled={isViewMode}/>
            </FieldContainer>
            <FieldContainer>
                <FieldLabel>Data de início</FieldLabel>
                <Input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} disabled={isViewMode}/>
            </FieldContainer>
            <FieldContainer>
                <FieldLabel>Data de término</FieldLabel>
                <Input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} disabled={isViewMode}/>
            </FieldContainer>
            <FieldContainer>
              <FieldLabel>Complemento</FieldLabel>
              <Textarea placeholder="Detalhes adicionais da campanha..." value={complement} onChange={e => setComplement(e.target.value)} disabled={isViewMode}/>
            </FieldContainer>
          </FormColumn>
          <FormColumn>
            <FieldContainer>
                <FieldLabel>Meta de Conversão</FieldLabel>
                <Input type="number" placeholder="Ex: 100" value={conversionGoal} onChange={e => setConversionGoal(e.target.value)} disabled={isViewMode}/>
            </FieldContainer>
            <FieldContainer>
                <FieldLabel>Origem</FieldLabel>
                <Input placeholder="Ex: Google Ads" value={origin} onChange={e => setOrigin(e.target.value)} disabled={isViewMode}/>
            </FieldContainer>
            <FieldContainer>
              <FieldLabel>Descrição Breve</FieldLabel>
              <Textarea placeholder="Objetivo principal da campanha..." value={description} onChange={e => setDescription(e.target.value)} disabled={isViewMode}/>
            </FieldContainer>
          </FormColumn>
        </FormGrid>

        <HeaderButton type="submit">
            {isViewMode ? 'Fechar' : (type === 'edit' ? 'Salvar Alterações' : 'Adicionar')}
        </HeaderButton>
      </Form>
    </BaseModal>
  );
};

export default CampaignModal;
