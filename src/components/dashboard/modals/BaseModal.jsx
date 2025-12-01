import React from 'react'
import styled from 'styled-components'
import HeaderButton from '../buttons/HeaderButton'

const BackgroundContainer = styled.div`
content: "";
display: ${({ $isOpen }) => $isOpen ? 'flex' : 'none'};
justify-content: center;
align-items: center;
position: fixed;
top: 0;
left: 0;
width: 100%;
height: 100%;
background-color: rgba(0, 0, 0, 0.76);
z-index: 999;
`

const Container = styled.div`
position: relative;
display: flex;
flex-direction: column; 
align-items: center;
min-width: 200px; ${'' /* Remover quando deixar responsivo */}
max-width: 600px;
${'' /* max-height: 590px; */}
width: 100%;
${'' /* height: 100%; */}
border-radius: 16px;
${'' /* border: 1px solid red;   */}
background-color: var(--color-bg-card);
box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.41);
label{
  color: var(--color-white-1);
}
`
const HeaderModal = styled.div`
position: relative;
width: 100%;
border-bottom: var(--bg-app-contrast);
display: flex;
position: relative;
flex-direction: Row;
width: 100%;
padding: 15px 20px;
${'' /* padding-top: 10px; */}
line-height: 1.75em;
align-items: center;
justify-content: space-between;

.h-title {
  font-size: 1.875em;
  font-family: var(--font-primary);
  font-weight: var(--font-weight-bold);
  color: var(--color-white-1);
  ${'' /* line-height: 1.75em; */}
}
.h-subtitle {
  font-size: 0.975em;
  font-family: var(--font-primary);
  font-weight: var(--font-weight-regular);
  color: var(--color-muted-white);
  line-height: 1.75em;
  margin-top: 5px
}
`

const CloseIcon = styled.i`
cursor: pointer;
font-size: 1.5em;
color: var(--color-white-1);
`

const MainContent = styled.div`
padding: 15px 20px;
${'' /* border: 1px dashed red; */}
width: 100%;
height: 100%;
`

const Footer = styled.div`
display: flex;
flex-direction: row;
justify-content: space-between;
width: 100%;
max-height: 70px;
gap: 10px;
padding: 15px 20px;
height: fit-content;
border-top: 1px solid rgba(0,0,0,0.1);
& > div {
  display: flex;
  gap: 10px
}
`


const BaseModal = ({ children, isOpen, setIsOpen, title, subtitle }) => {
  // const [isOpen, setIsOpen] = React.useState(true);
  const [mainContent, footer] = React.Children.toArray(children);
  function toggleModal() {
    setIsOpen(!isOpen);
  }

  return (
    <BackgroundContainer onClick={toggleModal} $isOpen={isOpen}>
      <Container onClick={(e) => { e.stopPropagation() }}>
        <HeaderModal>
          <div className='d-flex flex-column' >
            <span className='h-title'>{title}</span>
            <span className='h-subtitle'>{subtitle}</span>
          </div>
          <div className='d-flex justify-content-center align-items-center'>
            {/* <CloseIcon className="fa-solid fa-circle-xmark"></CloseIcon> */}
            <CloseIcon onClick={toggleModal} className="fa-solid fa-circle-xmark"></CloseIcon>
          </div>
        </HeaderModal>
        <MainContent>
          {mainContent}
        </MainContent>
        <Footer>
          {footer}
        </Footer>
      </Container>
    </BackgroundContainer>
  )
}

export default BaseModal
