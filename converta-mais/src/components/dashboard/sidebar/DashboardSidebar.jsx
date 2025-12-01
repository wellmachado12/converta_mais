import React from 'react'
import styled from 'styled-components'
// import logo from '../../../assets/DashboardSidebarLogo.svg'
import logo from '../../../assets/LogoWithoutBox.svg'
import SidebarMenu from './SidebarMenu'
import SidebarMenuItem from './SidebarMenuItem'
import LogoutSidebar from './LogoutSidebar'

const Aside = styled.aside`
  display: flex;
  box-sizing: border-box;
  ${'' /* max-width: 294px; */}
  position: relative
  width: 100%;
  overflow: hidden;
height: 100%;  position: relative;
  flex-direction: column;
  justify-content: space-between !important;
  border-right: 4px solid #CCCCCC;
  background-color: var(--color-bg-sidebar);
  ${'' /* &::before {
    content: "";
    position: absolute;
    top: 230px;
    right: -36.5px;
    width: 72px;
    height: 72px;
    border-radius: 100%;
    background-color: var(--color-bg-main);
    z-index: 991;
  } */}
`

const Logo = styled.img`
position: relative;
margin-top: 48px;
width: 100%;
max-width: 126px;
margin-bottom: 52px;
`
const DashboardSidebar = ({ actualPage }) => {
  return (
    <Aside id='sidebar'>
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Logo src={logo} alt="Converta Mais logo" />
        <SidebarMenu label="Menu Principal">
          <SidebarMenuItem isActive={actualPage === 'Home'} icon="fa-solid fa-house" title="Dashboard" path={"/dashboard"} />
          <SidebarMenuItem isActive={actualPage === 'Leads'} icon="fa-solid fa-address-book" title="Leads" path={"/dashboard/leads"} />
          <SidebarMenuItem isActive={actualPage === 'Campanhas'} icon="fa-solid fa-compass" title="Campanhas" path={"/dashboard/campanhas"} />
          <SidebarMenuItem isActive={actualPage === 'Relatórios'} icon="fa-solid fa-chart-simple" title="Relatórios" path={"/dashboard/relatorios"} />
        </SidebarMenu>
        <SidebarMenu label="Configurações">
          <SidebarMenuItem icon="fa-solid fa-gear" title="Configurações" />
          <SidebarMenuItem icon="fa-solid fa-circle-info" title="Ajuda" />
        </SidebarMenu>
      </div>
      <LogoutSidebar />
    </Aside>
  )
}

export default DashboardSidebar
