import React from 'react'
import styled from 'styled-components'

const HeaderButtonContainer = styled.button`
font-size: 1em;
text-wrap: nowrap
font-family: var(--font-primary);
font-weight: var(--font-weight-bold);
color: var(--color-emphasis-contrast);
background-color: var(--color-emphasis);
padding: 8px 30px;
border-radius: 4px;
border: none;
cursor: pointer;
`

const HeaderButton = ({children, onClick, ...props}) => {
  return (
    <HeaderButtonContainer {...props} onClick={onClick}>
      {children}
    </HeaderButtonContainer>
  )
}

export default HeaderButton
