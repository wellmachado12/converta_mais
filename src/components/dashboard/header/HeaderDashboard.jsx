import React, { useEffect, useRef } from 'react'
import styled from 'styled-components'
import BreadcrumbHeader from '../breadcrumb/BreadcrumbHeader'
import HeaderButton from '../buttons/HeaderButton'
import LeadModal from '../modals/LeadModal'
import { emit } from '../../../utils/eventBus'
import CampaignModal from '../modals/CampaignModal'
import backgroundHeader from '../../../assets/BackgroundHeader.png'
import ProfileImage from '../../../assets/profileImage.jpg'
import NotificationModal from '../modals/NotificationModal'

const user = {
  name: 'André',
  lastName: 'Silva',
  profileImage: ProfileImage
}

const MainHeader = styled.header`
width: 100%;
position: relative;
height: 100%;
min-height: 278px;
${'' /* background-color: var(--color-dark-200); */}
background-image: url(${backgroundHeader});
background-size: cover;
overflow: auto; /* impede o colapso */
`

const TopHeaderAccountInfo = styled.div`
  width: 100%;
  position: relative;
  margin-top: 33px;
  display: flex;
  gap: 20px;
  justify-content: end;
  align-items: center;
  ${'' /* border: 1px dashed red; */}
`
const ContainerIcoAccountInfo = styled.div`
position: relative;
display: flex;
gap: 20px;
`

const IcoAccountInfo = styled.i`
font-size: var(--ico-font-size-default);
color: var(--color-white-1);
cursor: pointer;
position: relative;
z-index: 1; 
`

const ContainerProfileUserImage = styled.div`
position: relative;
  width: 100%;
  height: 100%;
  max-width: 50px;
  max-height: 50px;
  & img {
    width: 100%;
    height: 100%;
    border-radius: 100%;
  }
  ${'' /* display: flex;
  justify-content: start;
  align-items: center;
  border: 1px dashed red; */}
`

const ContainerAccountUser = styled.div`
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
gap: 11px;
font-size: 1.125em;
font-family: var(--font-primary);
font-weight: var(--font-weight-medium);
color: var(--color-text-light);
cursor: pointer;
`

const HeaderInfo = styled.div`
display: grid;
grid-template-columns: minmax(max-content, 1fr) 1fr;
position: relative;
flex-direction: row;
justify-content: space-between;
align-items: center;
gap: 11px;
font-size: 1.125em;
font-family: var(--font-primary);
font-weight: var(--font-weight-medium) !important;
color: var(--color-text-light);
${'' /* border: 1px dashed red; */}
`
const ButtonsContainer = styled.div`
display: flex;
font-size: 0.925em;
position: relative;
height: 100%;
flex-direction: row;
justify-content: flex-end;
align-items: end;
gap: 11px;
${'' /* border: 1px dashed red; */}
`

const DropdownIco = styled.i`
font-size: var(--ico-font-size-default);
cursor: pointer;
position: relative;
z-index: 1;
transition: transform 0.3s ease-in-out;
&.open{
  transition: transform 0.3s ease-in-out;
  transform: rotate(180deg);
} 
`
const DropdownUserContainer = styled.div`
position: absolute;
transition: display 0.3s ease-in-out;
display: ${({ $isOpen }) => $isOpen ? 'flex' : 'none'};
${'' /* min-width: 150px; */}
right: 75px;
top: 45px;
flex-direction: column;
background-color: #3F3F3F;
border-radius: 4px;
z-index: 999;
background-color: var(--color-bg-main);
box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.08);
color: var(--color-text-primary);
span{
  font-family: var(--font-primary);
  font-weight: var(--font-weight-regular);
  text-align: left;
  position: relative;
  padding: 5px 10px;
  padding-right: 20px;
  max-width: 250px;
  white-space: nowrap;       /* impede a quebra de linha */
  overflow: hidden;          /* esconde o texto que passa do limite */
  text-overflow: ellipsis;   /* adiciona os "..." */
  display: block;            /* precisa ser um elemento com display block/inline-block */
  cursor: pointer;
  border-bottom: 1px solid rgba(0,0,0,0.1);
  &:hover{
    background-color: var(--color-bg-menu-item-hover);
  }
}
`


const HeaderDashboard = ({ actualPage }) => {
  const dropdownRef = useRef(null);

  const [showAddLeadModal, setShowAddLeadModal] = React.useState(false)
  const [showAddCampaignModal, setShowAddCampaignModal] = React.useState(false)
  const [showUserDropdown, setShowUserDropdown] = React.useState(false)
  const [notificationModal, setNotificationModal] = React.useState(false)
  const [openedNotification, setOpenedNotification] = React.useState(false)

  useEffect(() => {
    if(notificationModal === true){
      setOpenedNotification(true)
    }
  }, [notificationModal])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowUserDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <MainHeader>
      {/* Top Header Account Info - Informações do usuário e notificações */}
      <TopHeaderAccountInfo className='limit'>
        <ContainerIcoAccountInfo id='container-ico-account-info'>
          {/* Manipular a classe de notificação com "notification" */}
          <IcoAccountInfo onClick={() => setNotificationModal(!notificationModal)}  className={`fa-solid fa-bell ${openedNotification ? '' : 'notification'}`}></IcoAccountInfo>
          <IcoAccountInfo className="fa-solid fa-envelope"></IcoAccountInfo>
          <NotificationModal isOpen={notificationModal} setModal={setNotificationModal} />
        </ContainerIcoAccountInfo>
        <ContainerAccountUser id='container-account-user' onClick={() => setShowUserDropdown(!showUserDropdown)} >
          <ContainerProfileUserImage>
            <img src={user.profileImage} alt="" />
          </ContainerProfileUserImage>
          <span>{user.name}</span>
          <DropdownIco className={`fa-solid fa-caret-down ${showUserDropdown ? 'open' : ''}`}></DropdownIco>
          <DropdownUserContainer ref={dropdownRef} $isOpen={showUserDropdown}>
            <span><i className="fa-solid fa-user" style={{ marginRight: '5px' }}></i>Perfil</span>
            <span><i className="fa-solid fa-gear" style={{ marginRight: '0px' }}></i> Configurações</span>
            <span><i className="fa-solid fa-right-from-bracket" style={{ marginRight: '5px', rotate: '180deg' }}></i>Sair</span>
          </DropdownUserContainer>
        </ContainerAccountUser>
      </TopHeaderAccountInfo>

      {/* Header Info - Informações generais e ações */}
      <HeaderInfo className='limit'>
        <BreadcrumbHeader id={"breadcrumb-header"} oldPages="Dashboard" lastPage={actualPage} userName={user.name + ' ' + user.lastName} gender="m" />
        <ButtonsContainer>
          <HeaderButton id='new-campaign-button' onClick={() => setShowAddCampaignModal(true)}>Nova Campanha</HeaderButton>
          <HeaderButton id='new-lead-button' onClick={() => setShowAddLeadModal(true)}>Novo Lead</HeaderButton>
        </ButtonsContainer>
      </HeaderInfo>
      <LeadModal isOpen={showAddLeadModal} title={'Novo Lead'} subtitle={'Cadastrar um novo Lead'} setIsOpen={setShowAddLeadModal} onSuccess={() => emit('leads:updated')} />
      <CampaignModal setIsOpen={setShowAddCampaignModal} isOpen={showAddCampaignModal} title={'Nova Campanha'} subtitle={'Cadastrar uma nova campanha'} />
    </MainHeader>
  )
}

export default HeaderDashboard
