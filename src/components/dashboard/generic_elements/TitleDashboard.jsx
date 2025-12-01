import React from 'react'
import styled from 'styled-components'

const TitleDashboardContainer = styled.h1`
fonst-size: 2em;
font-family: var(--font-primary);
font-weight: var(--font-weight-bold);
color: var(--color-white-1);
line-height: 1.75em;
`

const TitleDashboard = ({children, id}) => {
  return (
    <TitleDashboardContainer id={id}>
      {children}
    </TitleDashboardContainer>
  )
}

export default TitleDashboard
