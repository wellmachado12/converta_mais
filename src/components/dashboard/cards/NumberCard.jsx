import React from 'react'
import styled from 'styled-components'
import HeaderButton from '../buttons/HeaderButton'

const Container = styled.div`
display: flex;
padding: 20px;
padding-top: 10px;
flex-direction: column;
justify-content: space-between;
align-items: center;
width: 100%;
height: 100%;
background-color: var(--color-bg-card);
border-radius: 16px;
`

const Header = styled.div`
display: flex;
position: relative;
flex-direction: column;
width: 100%;
line-height: 1.75em;
align-items: start;

.h-title {
  font-size: 1.125em;
  font-family: var(--font-primary);
  font-weight: var(--font-weight-bold);
  color: var(--color-white-1);
  line-height: 1.75em;
}
.h-subtitle {
  font-size: 0.875em;
  font-family: var(--font-primary);
  font-weight: var(--font-weight-regular);
  color: var(--color-muted-white);
  line-height: 1.75em;
  margin-top: -7px
}
`
const Value = styled.span`
font-size: 3em;
font-family: var(--font-primary);
font-weight: var(--font-weight-bold);
color: var(--color-white-1);
line-height: 1.75em;
`

const NumberCard = ({ title, subtitle, value, id }) => {
  return (
    <Container id={id}>
      <Header>
        <span className='h-title'>{title}</span>
        <span className='h-subtitle'>{subtitle}</span>
      </Header>
      <div>
        <Value>{value}</Value>
      </div>
      <div>
        <HeaderButton>Filtrar</HeaderButton>
      </div>
    </Container>
  )
}

export default NumberCard
