import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { on as onEvent, off as offEvent } from '../utils/eventBus';
import PageContainer from '../components/dashboard/generic_elements/PageContainer';
import Row from '../components/dashboard/generic_elements/DashboardRow';
import CardWithPercentInfo from '../components/dashboard/cards/CardWithPercentInfo';
import ProgressCard from '../components/dashboard/cards/ProgressCard';
import SimpleCardInfo from '../components/dashboard/cards/SimpleCardInfo';
import TitleDashboard from '../components/dashboard/generic_elements/TitleDashboard';
import LeadSatisfactionMeter from '../components/dashboard/charts/LeadSatisfactionMeter';
import Footer from '../components/dashboard/generic_elements/MainFooter';
import NumberCard from '../components/dashboard/cards/NumberCard';
import LeadDashboardWithFilters from '../components/dashboard/tables/LeadDashboardWithFilters';

// Vite uses import.meta.env for environment variables (prefixed by VITE_)
const API_URL = import.meta?.env?.VITE_API_URL || 'http://localhost:5000';
const PageLeads = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // fetchLeads is now declared here so we can pass as a callback to children
  const fetchLeads = useCallback(async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_URL}/api/leads`);
        if (!response.ok) throw new Error('Erro ao carregar leads');
        const data = await response.json();
        setLeads(data);
      } catch (error) {
        setError(error.message);
        console.error('Error fetching leads:', error);
      } finally {
        setLoading(false);
      }
  }, []);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  useEffect(() => {
    const handler = () => {
      fetchLeads();
    };
    onEvent('leads:updated', handler);
    return () => offEvent('leads:updated', handler);
  }, [fetchLeads]);

  const metrics = useMemo(() => {
    // NOTE: backend uses capitalized status values ('Convertido', 'Perdido')
    const convertidos = leads.filter(l => l.status === 'Convertido').length;
    const perdidos = leads.filter(l => l.status === 'Perdido').length;
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const novos = leads.filter(l => new Date(l.createdAt) >= sevenDaysAgo).length;
    const negative = leads.filter(l => l.temperature === 'Frio').length;
    const neutral = leads.filter(l => l.temperature === 'Morno').length;
    const positive = leads.filter(l => l.temperature === 'Quente').length;
    const total = leads.length;
    const percentConvertidos = total > 0 ? (convertidos / total) * 100 : 0;
    const percentPerdidos = total > 0 ? (perdidos / total) * 100 : 0;
    const percentNovos = total > 0 ? (novos / total) * 100 : 0;
    
    return { convertidos, perdidos, novos, negative, neutral, positive, total, percentConvertidos, percentPerdidos, percentNovos };
  }, [leads]);

  if (loading) return <div>Carregando...</div>;
  if (error) return <div>Erro: {error}</div>;

  // Warn in development when VITE_API_URL isn't set (helps debugging)
  if (import.meta.env.MODE !== 'production' && !import.meta?.env?.VITE_API_URL) {
    console.warn('VITE_API_URL não definido. Usando fallback http://localhost:5000');
  }

  return (
    <PageContainer>
      <Row columns="1fr 1fr 1fr" className="limit">
        <CardWithPercentInfo title={"Leads no Funil"} value={metrics.total} percent={`${metrics.percentNovos > 0 ? '+' : ''}${Math.round(metrics.percentNovos)}%`} />
        <CardWithPercentInfo title={"Leads Convertidos"} value={metrics.convertidos} percent={`${metrics.percentConvertidos > 0 ? '+' : ''}${Math.round(metrics.percentConvertidos)}%`} />
        <CardWithPercentInfo title={"Leads Perdidos"} value={metrics.perdidos} percent={`${metrics.percentPerdidos > 0 ? '+' : ''}${Math.round(metrics.percentPerdidos)}%`} />
      </Row>
      <Row columns="1fr 1fr 1fr" marginTop="20px" className="limit">
        <NumberCard title={"Total de Leads"} value={leads.length} />
        <NumberCard title={"Novos (7 dias)"} value={metrics.novos} />
        <SimpleCardInfo title={"Leads Convertidos"} value={metrics.convertidos} />
      </Row>
      <Row columns={`1fr fr`} marginTop="20px" className="limit">
        <LeadSatisfactionMeter negative={metrics.negative} neutral={metrics.neutral} positive={metrics.positive} id={"leadSatisfactionMeter"} />
        <LeadDashboardWithFilters registers={leads} onRefresh={fetchLeads} />
      </Row>
    </PageContainer>
  );
};

export default PageLeads