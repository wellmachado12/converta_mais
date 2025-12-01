import React, { useEffect, useMemo } from 'react'
import CardWithPercentInfo from '../components/dashboard/cards/CardWithPercentInfo'
import ProgressCard from '../components/dashboard/cards/ProgressCard'
import SimpleCardInfo from '../components/dashboard/cards/SimpleCardInfo'
import Row from '../components/dashboard/generic_elements/DashboardRow'
import TitleDashboard from '../components/dashboard/generic_elements/TitleDashboard'
import GaugeCard from '../components/dashboard/charts/GaugeCard'
import LeadSatisfactionMeter from '../components/dashboard/charts/LeadSatisfactionMeter'
import Footer from '../components/dashboard/generic_elements/MainFooter'
import PageContainer from '../components/dashboard/generic_elements/PageContainer'
import LeadDashboardTable from '../components/dashboard/tables/LeadDashboardTable'
import { driver } from "driver.js";
import "driver.js/dist/driver.css";

const driverObj = driver({
  showProgress: true,
  overlayColor: '#000000ff',
  progressText: `{{current}} de {{total}}`,
  nextBtnText: 'Próximo',
  prevBtnText: 'Anterior',
  doneBtnText: 'Fechar',
  steps: [
    // { element: '#sidebar', popover: { title: 'Menu lateral', description: 'Menu usado para navegar entre as páginas do aplicativo.' } },
    // { element: '#breadcrumb-header', popover: { title: 'Localização e boas vindas', description: 'Aqui você fica sabendo em que página estamos e um texto de boas vindas.' } },
    // { element: '#container-ico-account-info', popover: { title: 'Notificações e mensagens', description: 'Aqui você pode visualizar notificações e mensagens da sua conta.' } },
    // { element: '#container-account-user', popover: { title: 'Perfil', description: 'Aqui você tem acesso a um menu com ações rápidas para gerenciar sua conta.' } },
    // { element: '#new-campaign-button', popover: { title: 'Criar nova campanha', description: 'Botão de ação rápida para criar uma nova campanha' } },
    // { element: '#new-lead-button', popover: { title: 'Criar novo lead', description: 'Botão de ação rápida para criar um novo lead.' } },
    // { element: '.percent-info-row-1', popover: { title: 'Informações gerais sobre Leads', description: 'Aqui nós temos informações gerais sobre Leads, um breve resumo do que você irá encontrar na página de Leads.' } },
    // { element: '.percent-info-row-2', popover: { title: 'Meta e Leads totais', description: 'Aqui você acompanhará sua meta e poderá verificar quantos leads você tem no total.' } },
    // { element: '#titleDashboard', popover: { title: 'Título informativo', description: 'Título da página em que você está.' } },
    // { element: '#gaugeCard', popover: { title: 'Métricas do Funil', description: 'Aqui você poderá verificar as métricas de faturamnento do seu funil de vendas.' } },
    // { element: '#leadSatisfactionMeter', popover: { title: 'Medidor de satisfação', description: 'Acompanhe a satisfação dos leads com o medidor de satisfação.' } },
    // { element: '#leadDashboardTable', popover: { title: 'Tabela de Leads', description: 'Uma tabela para você acompanhar os últimos leads cadastrados.' } },
    { element: '#sidebar', popover: { title: 'Menu de Navegação', description: 'Use este menu lateral para acessar rapidamente todas as páginas do aplicativo.' } },
    { element: '#breadcrumb-header', popover: { title: 'Caminho e Boas-vindas', description: 'Mostra em qual página você está e exibe uma mensagem de boas-vindas personalizada.' } },
    { element: '#container-ico-account-info', popover: { title: 'Central de Notificações', description: 'Visualize aqui suas notificações e mensagens importantes da conta.' } },
    { element: '#container-account-user', popover: { title: 'Perfil do Usuário', description: 'Acesse opções rápidas para gerenciar sua conta e configurações pessoais.' } },
    { element: '#new-campaign-button', popover: { title: 'Nova Campanha', description: 'Crie uma nova campanha de forma rápida com este botão de atalho.' } },
    { element: '#new-lead-button', popover: { title: 'Novo Lead', description: 'Cadastre rapidamente um novo lead utilizando este botão de ação.' } },
    { element: '.percent-info-row-1', popover: { title: 'Resumo de Leads', description: 'Aqui você encontra um resumo geral com informações importantes sobre seus leads.' } },
    { element: '.percent-info-row-2', popover: { title: 'Metas e Totais', description: 'Acompanhe suas metas e confira o número total de leads cadastrados.' } },
    { element: '#titleDashboard', popover: { title: 'Título da Página', description: 'Exibe o título informativo da página atual do painel.' } },
    { element: '#gaugeCard', popover: { title: 'Indicadores do Funil', description: 'Monitore as métricas e resultados financeiros do seu funil de vendas.' } },
    { element: '#leadSatisfactionMeter', popover: { title: 'Satisfação dos Leads', description: 'Acompanhe o nível de satisfação dos seus leads com este medidor.' } },
    { element: '#leadDashboardTable', popover: { title: 'Tabela de Leads Recentes', description: 'Consulte aqui a lista dos últimos leads cadastrados em sua conta.' } },

  ]
});



// const driverObj = driver({
//   showProgress: true,
//   allowClose: false,
// });

// driverObj.defineSteps([
//   {
//     element: "#container-account-user",
//     popover: { title: "Teste", description: "Teste Aqui" }
//   },
//   // {
//   //   element: "#dashboard-card",
//   //   popover: { title: "Métricas", description: "Veja os indicadores aqui." }
//   // }
// ]);

// const [campaign, setCampaign] = React.useState(() => {
//     if (type === 'edit') return data.campaign
//     return ''
//   });
//   const [status, setStatus] = React.useState(() => {
//     if (type === 'edit') return data.status
//     return ''
//   });
//   const [temperature, setTemperature] = React.useState(() => {
//     if (type === 'edit') return data.temperature
//     return ''
//   });
//   const [name, setName] = React.useState(() => {
//     if (type === 'edit') return data.name
//     return ''
//   });
//   const [email, setEmail] = React.useState(() => {
//     if (type === 'edit') return data.email
//     return ''
//   });
//   const [phone, setPhone] = React.useState(() => {
//     if (type === 'edit') return data.phone
//     return ''
//   });
//   const [origin, setOrigin] = React.useState(() => {
//     if (type === 'edit') return data.origin
//     return ''
//   });
//   const [registeredAt, setRegisteredAt] = React.useState(() => {
//     if (type === 'edit') return data.registeredAt
//     return ''
//   });
//   const [convertedAt, setConvertedAt] = React.useState(() => {
//     if (type === 'edit') return data.convertedAt
//     return ''
//   });

const leads = [
  {
    id: 1,
    status: 'Em processo',
    campaign: 'Campanha 2',
    temperature: 'Quente',
    registeredAt: '2025-01-01',
    convertedAt: '2025-01-02',
    name: 'Marcos Alberto',
    phone: '(53) 99104-8377',
    email: 'alberto.marcos@gmail.com',
    registered: '1 dia',
    origin: 'Site'
  },
  {
    id: 2,
    status: 'Convertido',
    campaign: 'Campanha 4',
    temperature: 'Quente',
    registeredAt: '2025-01-01',
    convertedAt: '2025-01-02',
    name: 'Leticia Silva',
    phone: '(53) 99184-4566',
    email: 'let.silva@gmail.com',
    registered: '1 dia',
    origin: 'Site'
  },
  {
    id: 3,
    status: 'Perdido',
    campaign: 'Campanha 3',
    temperature: 'Frio',
    registeredAt: '2025-01-01',
    convertedAt: '0000-00-00',
    name: 'Aurelio Sanches',
    phone: '(99) 99185-9475',
    email: 'aurelio99@hotmail.com',
    registered: '1 dia',
    origin: 'Instagram'
  },
]

const PageHome = () => {
  const [isFirstLoad, setIsFirstLoad] = React.useState(() => {
    if (!localStorage.getItem('isFirstLoad')) {
      localStorage.setItem('isFirstLoad', false)
      return true
    } else {
      return false
    }
  })

  useEffect(() => {
    if(isFirstLoad){
      driverObj.drive();
    }
  }, [isFirstLoad])
  
  // useEffect(() => {
  //   driverObj.drive();
  //   // if(isFirstLoad){
  //   //   // driverObj.start()
  //   // }
  // }, [])

  // alert(isFirstLoad)
  // compute simple metrics for demo leads array
  const total = leads.length;
  const convertidos = leads.filter(l => l.status === 'Convertido').length;
  const perdidos = leads.filter(l => l.status === 'Perdido').length;
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  const novos = leads.filter(l => new Date(l.registeredAt) >= sevenDaysAgo).length;
  const percentConvertidos = total > 0 ? Math.round((convertidos / total) * 100) : 0;
  const percentPerdidos = total > 0 ? Math.round((perdidos / total) * 100) : 0;
  const percentNovos = total > 0 ? Math.round((novos / total) * 100) : 0;

  // Warn in development if VITE_API_URL is not set (helps debugging)
  if (import.meta.env.MODE !== 'production' && !import.meta?.env?.VITE_API_URL) {
    console.warn('VITE_API_URL não definido. Usando fallback http://localhost:5000');
  }

  return (
    <PageContainer>
      <Row columns="1fr 1fr 1fr" className="limit percent-info-row-1">
        <CardWithPercentInfo title={"Leads no Funil"} value={leads.length} percent={`${percentNovos > 0 ? '+' : ''}${percentNovos}%`} />
        <CardWithPercentInfo title={"Leads Convertidos"} value={convertidos} percent={`${percentConvertidos > 0 ? '+' : ''}${percentConvertidos}%`} />
        <CardWithPercentInfo title={"Leads Perdidos"} value={perdidos} percent={`${percentPerdidos > 0 ? '+' : ''}${percentPerdidos}%`} />
      </Row>
      <Row columns="1fr 1fr 1fr" marginTop="20px" className="limit percent-info-row-2">
        <ProgressCard style={{ gridColumn: "span 2" }} progress={85} />
        <SimpleCardInfo title={"Total de Leads"} value={"1.333"} />
      </Row>
      <Row marginTop="20px" className="limit">
        <TitleDashboard id={"titleDashboard"}>Home</TitleDashboard>
      </Row>
      <Row columns={"1fr 2fr"} marginTop="20px" className="limit">
        <GaugeCard id={"gaugeCard"} actualValue={760} max={1000} color="#4CAF50" />
        <LeadSatisfactionMeter id={"leadSatisfactionMeter"} negative={100} neutral={200} positive={1000} />
      </Row>
      <Row marginTop="20px" className="limit" marginBottom={"20px"}  >
        <LeadDashboardTable id={"leadDashboardTable"} registers={leads} />
      </Row>
      <Footer />
      {/* <BaseModal ></BaseModal> */}
    </PageContainer>
  )
}

export default PageHome
