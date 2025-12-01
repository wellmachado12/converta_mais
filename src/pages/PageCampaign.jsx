import React from 'react';
import styled from 'styled-components';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Row from '../components/dashboard/generic_elements/DashboardRow';
import PageContainer from '../components/dashboard/generic_elements/PageContainer';
import CardWithPercentInfo from '../components/dashboard/cards/CardWithPercentInfo';
import ProgressCard from '../components/dashboard/cards/ProgressCard';
import SimpleCardInfo from '../components/dashboard/cards/SimpleCardInfo';
import TitleDashboard from '../components/dashboard/generic_elements/TitleDashboard';
import LeadSatisfactionMeter from '../components/dashboard/charts/LeadSatisfactionMeter';
import NumberCard from '../components/dashboard/cards/NumberCard';
import CampaignDashboardTable from '../components/dashboard/tables/CampaignDashboardTable';

const PageCampaign = () => {
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      <PageContainer>
        <Row columns="1fr 1fr 1fr" className={"limit"}>
          <CardWithPercentInfo title={"Leads"} percent={"+20%"} />
          <CardWithPercentInfo title={"Leads Convertidos"} percent={"+20%"} />
          <CardWithPercentInfo title={"Leads Perdidos"} percent={"+20%"} />
        </Row>
        <Row columns={"2fr 1fr"} className={"limit"} marginTop={"20px"}>
          <ProgressCard progress={85} />
          <SimpleCardInfo title={"Total de Leads"} value={"1.333"} />
        </Row>
        <Row marginTop="20px" className="limit">
          <TitleDashboard>Campanhas</TitleDashboard>
        </Row>
        <Row columns={"2fr 1fr"} marginTop="20px" className="limit">
          <LeadSatisfactionMeter negative={100} neutral={200} positive={1000} />
          <NumberCard title={"Leads Novos"} subtitle={"Leads nos últimos 7 dias"} value={"32"} />
        </Row>
        <Row marginTop={"20px"} marginBottom={"20px"} className="limit">
          <CampaignDashboardTable />
        </Row>
      </PageContainer>
    </>
  );
};

export default PageCampaign;
