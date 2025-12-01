import React, { useState, useEffect } from 'react';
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

const PageLeads = () => {
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/leads');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setLeads(data);
      } catch (error) {
        console.error('Error fetching leads:', error);
      }
    };

    fetchLeads();
  }, []);

  return (
    <PageContainer>
      <Row columns="1fr 1fr 1fr" className={"limit"}>
        <CardWithPercentInfo title={"Leads"} percent={"+20%"} />
        <CardWithPercentInfo title={"Leads Convertidos"} percent={"+20%"} />
        <CardWithPercentInfo title={"Leads Perdidos"} percent={"+20%"} />
      </Row>
      <Row columns={"2fr 1fr"} className={"limit"} marginTop={"20px"}>
        <ProgressCard progress={85} />
        <SimpleCardInfo title={"Total de Leads"} value={leads.length} />
      </Row>
      <Row marginTop="20px" className="limit">
        <TitleDashboard>Leads</TitleDashboard>
      </Row>
      <Row columns={"2fr 1fr"} marginTop="20px" className="limit">
        <LeadSatisfactionMeter negative={100} neutral={200} positive={1000} />
        <NumberCard title={"Leads Novos"} subtitle={"Leads nos últimos 7 dias"} value={"32"} />
      </Row>
      <Row marginTop={"20px"} marginBottom={"20px"} className="limit">
        <LeadDashboardWithFilters registers={leads} />
      </Row>
      <Footer />
    </PageContainer>
  );
};

export default PageLeads;
