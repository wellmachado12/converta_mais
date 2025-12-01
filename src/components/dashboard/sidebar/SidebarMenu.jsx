import React from 'react'
import styled from 'styled-components'


const MenuSidebar = styled.ul`
${'' /* border: 1px dashed green; */}
display: flex;
justify-content: center;
align-items: start;
flex-direction: column;
width: 100%;
position: relative;
padding: 0;
list-style: none;
${'' /* margin-top: 52px; */}
`
const MenuTitle = styled.div`
display: flex;
justify-content: center;
align-items: start;
flex-direction: column;
width: 100%;
padding-left: 12px;
position: relative;
font-family: var(--font-primary);
font-weight: var(--font-weight-regular);
top: 5px;
position: relative;
margin-bottom: 10px
`

const SidebarMenuTitle = styled.span`
font-size: 0.9375em;
color: var(--color-text-muted);
`
const SidebarMenu = ({ label, children }) => {
  return (
    <MenuSidebar>
      <MenuTitle>
        <SidebarMenuTitle>{label}</SidebarMenuTitle>
      </MenuTitle>
      {children}
    </MenuSidebar>
  )
}

export default SidebarMenu
