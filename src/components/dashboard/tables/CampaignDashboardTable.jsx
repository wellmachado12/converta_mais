import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios'; 
import { toast } from 'react-toastify';
import HeaderButton from '../buttons/HeaderButton';
import Input from '../generic_elements/DefaultDashboardInput';
import CampaignModal from '../modals/CampaignModal';
import VerticalTableMenu from '../generic_elements/VerticalTableMenu';

const DashboardTableContainer = styled.div`
  position: relative;
  width: 100%;
  height: fit-content;
  border-radius: 16px;
  background-color: var(--color-bg-card);
`;

const TitleContainer = styled.div`
  display: flex;
  position: relative;
  flex-direction: column;
  line-height: 1.75em;

  .h-title {
    font-size: 2em;
    font-family: var(--font-primary);
    font-weight: var(--font-weight-bold);
    color: var(--color-white-1);
    line-height: 1.75em;
  }
  .h-subtitle {
    font-size: 0.875em;
    font-family: var(--font-primary);
    font-weight: var(--font-weight-regular);
    color: var(--color-muted-white);
    line-height: 1.75em;
    margin-top: -10px;
  }
`;

const Header = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-direction: Row;
  padding: 10px 20px;
  line-height: 1.75em;
`;

const SearchContainer = styled.div`
  display: flex;
  position: relative;
  align-items: center;
  justify-content: center;
  flex-direction: Row;
  height: 100%;
  gap: 10px;
  line-height: 1.75em;
`;

const Table = styled.table`
  width: 100%;
  thead {
    tr {
      th {
        padding: 15px;
        color: var(--color-white-1);
        background-color: var(--bg-app-contrast);
        text-align: left;
      }
    }
  }
  tbody {
    tr {
      td {
        padding: 15px;
        border-bottom: 1px solid var(--bg-app-contrast);
        color: var(--color-white-1); 
      }
    }
  }
`;

const StatusBadge = styled.span`
  padding: 4px 12px;
  border-radius: 16px;
  font-size: 0.875em;
  background-color: ${props => 
    props.status === 'Ativa' ? '#28a745' : '#dc3545'};
  color: white;
`;

const CampaignDashboardTable = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [modalType, setModalType] = useState('create'); // 'create', 'edit', or 'view'

  const fetchCampaigns = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/campaigns', {
        headers: { 'x-auth-token': token },
      });
      setCampaigns(res.data);
    } catch (err) {
      console.error('Erro ao buscar campanhas:', err);
      toast.error('Não foi possível carregar as campanhas.');
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const handleOpenModal = (type, campaign = null) => {
    setModalType(type);
    setSelectedCampaign(campaign);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCampaign(null);
  };

  const handleDelete = async (campaignId) => {
    if (window.confirm('Tem certeza que deseja excluir esta campanha? Esta ação é irreversível.')) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:5000/api/campaigns/${campaignId}`, {
          headers: { 'x-auth-token': token },
        });
        toast.success('Campanha excluída com sucesso!');
        fetchCampaigns(); // Atualiza a lista
      } catch (err) {
        console.error('Erro ao excluir campanha:', err);
        toast.error('Erro ao excluir campanha.');
      }
    }
  };

  const filteredCampaigns = campaigns.filter(campaign =>
    (campaign.name || '').toLowerCase().includes(search.toLowerCase())
  );

  const formatCurrency = (value) => {
    if (typeof value !== 'number') return 'R$ 0,00';
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  }

  return (
    <DashboardTableContainer>
      <Header>
        <TitleContainer>
          <span className='h-title'>Campanhas</span>
          <span className='h-subtitle'>Acompanhe de perto as suas campanhas</span>
        </TitleContainer>
        <SearchContainer>
          <Input
            type="text"
            placeholder="Buscar campanha"
            typeInput="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <HeaderButton onClick={() => handleOpenModal('create')}>Nova Campanha</HeaderButton>
        </SearchContainer>
      </Header>
      
      <Table>
        <thead>
          <tr>
            <th>Nome da Campanha</th>
            <th>Orçamento</th>
            <th>Data de Início</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {filteredCampaigns.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: 'center' }}>
                Nenhuma campanha encontrada
              </td>
            </tr>
          ) : (
            filteredCampaigns.map(campaign => (
              <tr key={campaign._id}>
                <td>{campaign.name}</td>
                <td>{formatCurrency(campaign.conversionGoal)}</td>
                <td>{new Date(campaign.startDate).toLocaleDateString('pt-BR')}</td>
                <td>
                  <StatusBadge status={campaign.status}>{campaign.status}</StatusBadge>
                </td>
                <td>
                  <VerticalTableMenu
                    onClickView={() => handleOpenModal('view', campaign)}
                    onClickEdit={() => handleOpenModal('edit', campaign)}
                    onClickDelete={() => handleDelete(campaign._id)}
                  />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

      {isModalOpen && (
        <CampaignModal
          isOpen={isModalOpen}
          setIsOpen={handleCloseModal}
          type={modalType}
          campaignData={selectedCampaign}
          refreshCampaigns={fetchCampaigns}
        />
      )}
    </DashboardTableContainer>
  );
};

export default CampaignDashboardTable;
