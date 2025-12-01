import React from 'react'
import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'

const LabelItem = styled.span`
color: var(--color-text-muted);
margin-left: 12px;
`

const MenuItem = styled.li`
display: flex;
align-items: center;
justify-content: start;

padding-left: 32px;
text-decoration: none;
font-size: 1.125em;
font-family: var(--font-primary);
font-weight: var(--font-weight-medium);
color: var(--color-text-primary);
line-height: 1.75em;
cursor: pointer;
${'' /* border: 1px dashed green; */}
width: 100%;
margin: 3px 0px;
padding: 10px 0;
padding-left: 32px; 

&:hover, &.active {
  background: #29263A;
  background: linear-gradient(90deg,rgba(41, 38, 58, 0.19) 0%, rgba(41, 38, 58, 0) 100%);
  border-left: 7px solid rgba(41, 38, 58, 1);
  
  ${LabelItem}{
    color: var(--color-text-primary) !important;
  }
}
`

const IconMenuItem = styled.i`
font-size: var(--ico-font-size-default)
${'' /* color:  */}
`

const SidebarMenuItem = ({ icon, title, isActive, path }) => {
  const navigate = useNavigate();
  return (
    <MenuItem className={isActive ? 'active' : ''} onClick={() => { navigate(path) }}>
      <IconMenuItem className={icon}></IconMenuItem><LabelItem>{title}</LabelItem>
    </MenuItem>
  )
}

export default SidebarMenuItem
