import React from 'react'
import styled from 'styled-components'

const CardContainer = styled.div`
display: grid;
grid-template-columns: 1fr;
grid-template-rows: 1fr 46px;
width: 100%;
max-width: 308px;
max-height: 190px;
border-radius: 16px;
overflow: hidden;
${'' /* border: 1px dashed red; */}
background-color: var(--color-bg-card);
`

const HeaderCard = styled.div`
display: flex;
justify-content: space-between;
align-items: center;
height: 100%;
padding: 16px;
${'' /* border: 1px dashed green; */}
`
const FooterCard = styled.div`
display: flex;
justify-content: start;
gap: 10px;
padding: 16px;
align-items: center;
height: 100%;
max-height: 46px;
font-family: var(--font-primary);
${'' /* border: 1px dashed yellow; */}
background-color: var(--color-footer-card);
`

const TitleCard = styled.span`
font-size: 1.125em;
font-family: var(--font-primary);
font-weight: var(--font-weight-bold);
color: var(--color-white-1);
line-height: 1.75em;
${'' /* cursor: pointer; */}
`
const ValueCard = styled.span`
font-size: 1.875em;
font-family: var(--font-primary);
font-weight: var(--font-weight-bold);
color: var(--color-white-1);
`

const SubtitleCard = styled.span`
font-size: 0.875em;
font-family: var(--font-primary);
font-weight: var(--font-weight-medium);
color: var(--color-muted-white);
line-height: 1.75em;
cursor: pointer;
`

const IcoCard = styled.i`
display: flex;
width: 56px;
height: 56px;
border-radius: 100%;
justify-content: center;
align-items: center;
font-size: 1.650em;
background-color: var(--color-emphasis);

`
const SpanPercent = styled.span`
font-size: 0.875em;
vertical-align: middle;
text-align: center;
min-width: 54px;
font-family: var(--font-primary);
font-weight: var(--font-weight-regular);
color: var(--color-emphasis-contrast);
line-height: 1.75em;
background-color: var(--color-emphasis);
padding: 5px;
border-radius: 44px;
`

const CardWithPercentInfo = ({ title, ico, percent, days, id, value }) => {
  return (
    <CardContainer id={id}>
      <HeaderCard>
        <div className='d-flex flex-column'>
          <TitleCard>{title || "Lorem Ipsum"}</TitleCard>
          {value !== undefined && <ValueCard>{typeof value === 'number' ? value.toLocaleString('pt-BR') : value}</ValueCard>}
          <SubtitleCard className='c-pointer'>Ver mais</SubtitleCard>
        </div>
        <div>
          <IcoCard className={ico || "fa-solid fa-filter"}></IcoCard>
        </div>
      </HeaderCard>
      <FooterCard>
        <SpanPercent>{percent || "0%"}</SpanPercent> <span style={{ color: "var(--color-white-1)" }}>Nos últimos {days || "30"} dias</span>
      </FooterCard>
    </CardContainer>
  )
}

export default CardWithPercentInfo
