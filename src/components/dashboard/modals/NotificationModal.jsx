import React, { useEffect, useRef } from 'react'
import styled from 'styled-components'
import HeaderButton from '../buttons/HeaderButton'

const NotificationContainer = styled.div`
${'' /* position: absolute; */}
display: ${({ $isOpen }) => $isOpen ? 'block' : 'none'};
max-height: 180px;
overflow-y: scroll;
position: absolute;
min-width: 300px;
${'' /* width: 100% !important; */}
${'' /* display: flex; */}
transition: display 0.3s ease-in-out;
${'' /* padding: 10px; */}
${'' /* display: ${({ isOpen }) => isOpen ? 'flex' : 'none'}; */}
${'' /* min-width: 150px; */}
right: 0px;
top: 30px;
flex-direction: column;
background-color: #3F3F3F;
border-radius: 4px;
z-index: 999;
background-color: var(--color-bg-card);
color: var(--color-white-1) !important;
box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.08);
color: var(--color-text-primary);
box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.08);
border: 1px solid rgba(255, 255, 255, 0.2);
`
const NotificationHeader = styled.div`
padding: 10px;
span{
  font-weight: var(--font-weight-bold);
}`
const NotificationSubHeader = styled.div`
padding: 10px;
display: flex;
flex-direction: row;
justify-content: space-between;
align-items: center;
gap: 11px;
font-size: 1.125em;
font-family: var(--font-primary);
font-weight: var(--font-weight-medium);
color: var(--color-muted-white);
background-color: var(--bg-app-contrast);
${'' /* cursor: pointer; */}
`
const NotificationContent = styled.div`
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
gap: 11px;
font-size: 1.125em;
font-family: var(--font-primary);
font-weight: var(--font-weight-medium);
color: var(--color-white-1);
${'' /* box-shadow: inset 0 0 0 1px var(--color-muted-white); */}
`
const Notification = styled.div`
padding: 10px;
cursor: pointer;
& div > .nt-title{
  font-size: 0.825em;
}
& div > .nt-subtitle{
  font-size: 0.725em;
}
& .nt-content{
  font-size: 0.725em;
  color: var(--color-muted-white);
  margin-top: 5px;
}
&:nth-child(even){
  background-color: var(--bg-app-contrast);
}
${'' /* display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
padding: 10px;
gap: 11px;
font-size: 1.125em;
font-family: var(--font-primary);
font-weight: var(--font-weight-medium);
color: var(--color-white-1); */}
`
const NotificationModal = ({ isOpen, setModal }) => {
  const notificationRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setModal(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <NotificationContainer ref={notificationRef} $isOpen={isOpen}>
      <NotificationHeader>
        <div className='d-flex justify-content-between align-items-center'>
          <span className='nt-title'>Notificações</span>
          <HeaderButton style={{ fontSize: '14px' }}>Ler Tudo</HeaderButton>
        </div>
      </NotificationHeader>
      <NotificationSubHeader>
        <span style={{ fontSize: '0.800em' }}>Hoje</span>
      </NotificationSubHeader>
      <NotificationContent>
        <Notification>
          <div className='d-flex justify-content-between align-items-center'>
            <span className='nt-title'>Notificação 1</span>
            <span className='nt-subtitle'>5h atrás</span>
          </div>
          <p className='nt-content'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Notification>
        <Notification>
          <div className='d-flex justify-content-between align-items-center'>
            <span className='nt-title'>Notificação 2</span>
            <span className='nt-subtitle'>5h atrás</span>
          </div>
          <p className='nt-content'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Notification>
        <Notification>
          <div className='d-flex justify-content-between align-items-center'>
            <span className='nt-title'>Notificação 3</span>
            <span className='nt-subtitle'>5h atrás</span>
          </div>
          <p className='nt-content'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Notification>
      </NotificationContent>
    </NotificationContainer>
  )
}

export default NotificationModal
