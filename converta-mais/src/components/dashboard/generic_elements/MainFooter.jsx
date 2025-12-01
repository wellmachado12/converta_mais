import React from 'react'
import styled from 'styled-components'

const Footer = styled.div`
display: flex;
justify-content: center;
padding: 8px;
position: relative;
width: 100%;
height: fit-content;
color: var(--color-text-light);
background-color: var(--bg-app-contrast);
`

const MainFooter = () => {
  return (
    <Footer>
      <span>Converta Mais ® 2025 | Todos os Direitos Reservados</span>
    </Footer>
  )
}

export default MainFooter
