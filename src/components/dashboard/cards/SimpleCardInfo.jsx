import React from 'react'
import styled from 'styled-components'

const SimpleCardInfoContainer = styled.div`
background-color: var(--color-bg-card);
border-radius: 16px;
display: flex;
flex-direction: row;
justify-content: space-between;
align-items: center;
padding: 16px;
`
const CardTitle = styled.span`
font-size: 1.125em;
font-family: var(--font-primary);
font-weight: var(--font-weight-bold);
color: var(--color-white-1);
line-height: 1.75em;
`

const CardValue = styled.span`
font-size: 1.875em;
font-family: var(--font-primary);
font-weight: var(--font-weight-bold);
color: var(--color-muted-white);
line-height: 1.75em;
`
const SimpleCardInfo = ({ title, value, id }) => {
  return (
    <SimpleCardInfoContainer  id={id}>
      <CardTitle>{title || "Lorem Ipsum"}</CardTitle>
      <CardValue>{value || "1.333"}</CardValue>
    </SimpleCardInfoContainer>
  )
}

export default SimpleCardInfo
