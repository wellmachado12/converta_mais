import React from 'react'
import styled from 'styled-components'
import HeaderButton from '../buttons/HeaderButton'
const LeadSatisfactionContainer = styled.div`
width: 100%;
height: 100%;
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
border-radius: 16px;
padding-bottom: 20px;
background-color: var(--color-bg-card); 
`

const Header = styled.div`
display: flex;
position: relative;
flex-direction: column;
width: 100%;
padding: 0px 20px;
padding-top: 10px;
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
const RankingContainer = styled.div`
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
width: 100%;
gap: 10px;
height: 100%;
padding: 10px 20px;

div{
  height: 42px;
  ${'' /* width: 33%; */}
  border-radius: 12px;
  ${'' /* border: 1px solid red; */}
}
.negative{
  background-color: #DB4553;
  ${'' /* width: 33.33%; */}
}
.neutral{
  background-color: #FFCE56;
  ${'' /* width: 33.33%; */}

}
.positive{
  background-color: #84CA37;
  ${'' /* width: 33.33%; */}

}
`
const Footer = styled.div`
display: flex;
flex-direction: row;
justify-content: space-between;
padding: 10px 20px;
align-items: center;
width: 100%;
gap: 10px;
height: 100%;

${'' /* padding: 10px 20px; */}
`
const FooterTitle = styled.span`
font-family: var(--font-primary);
font-weight: var(--font-weight-regular);
color: var(--color-white-1);
`

const FooterNumberInfo = styled.span`
font-family: var(--font-primary);
font-weight: var(--font-weight-bold);
color: var(--color-white-1);`

const NegativeBar = styled.div`
width: ${({ percent }) => percent}%;
display: ${({ percent }) => percent === 0 ? 'none' : ''};
`
const NeutralBar = styled.div`
width: ${({ percent }) => percent}%;
display: ${({ percent }) => percent === 0 ? 'none' : ''};
`
const PositiveBar = styled.div`
width: ${({ percent }) => percent}%;
display: ${({ percent }) => percent === 0 ? 'none' : ''};
`

const NegativeIco = styled.i`
color: #DB4553;
`
const NeutralIco = styled.i`
color: #FFCE56;
`
const PositiveIco = styled.i`
color: #84CA37;
`
const LeadSatisfactionMeter = ({ negative = 0, neutral = 0, positive = 0, id }) => {
  const total = negative + neutral + positive;
  const percentNegative = (negative / total) * 100;
  const percentNeutral = (neutral / total) * 100;
  const percentPositive = (positive / total) * 100;
  return (
    <LeadSatisfactionContainer id={id}>
      <Header>
        <span className='h-title'>Progresso com Leads</span>
        <span className='h-subtitle'>Satisfação</span>
      </Header>
      <RankingContainer>
        <NegativeBar percent={percentNegative} className='negative'></NegativeBar>
        <NeutralBar percent={percentNeutral} className='neutral'></NeutralBar>
        <PositiveBar percent={percentPositive} className='positive'></PositiveBar>
      </RankingContainer>
      <Footer>
        <div className='d-flex flex-row gap-4'>
          <div className='negative d-flex flex-column'>
            <FooterTitle>Negativo</FooterTitle>
            <span><NegativeIco className="fa-regular fa-face-frown-open"></NegativeIco> <FooterNumberInfo>{(negative).toLocaleString() || 0 }</FooterNumberInfo></span>
          </div>
          <div className='neutral d-flex flex-column'>
            <FooterTitle>Neutros</FooterTitle>
            <span><NeutralIco className="fa-regular fa-face-meh"></NeutralIco> <FooterNumberInfo>{(neutral).toLocaleString() || 0}</FooterNumberInfo></span>
          </div>
          <div className='positive d-flex flex-column'>
            <FooterTitle>Positivos</FooterTitle>
            <span><PositiveIco className="fa-regular fa-face-smile"></PositiveIco> <FooterNumberInfo>{(positive).toLocaleString() || 0}</FooterNumberInfo></span>
          </div>
        </div>
        <HeaderButton>Ver detalhes</HeaderButton>
      </Footer>
    </LeadSatisfactionContainer>
  )
}

export default LeadSatisfactionMeter
