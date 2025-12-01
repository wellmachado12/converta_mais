import React from 'react'
import styled from 'styled-components'

const ProgressCardContainer = styled.div`
display: flex;
justify-content: space-between;
align-items: center;
max-width: 656px;
min-height: 80px;
flex-direction: column;
width: 100%;
height: 100%;
padding: 16px;
border-radius: 16px;
background-color: var(--color-bg-card);
${'' /* border: 1px dashed green; */}
`

const ProgressCardHeader = styled.div`
display: flex;
justify-content: space-between;
align-items: center;
width: 100%;
height: 100%;
`
const ProgressBarContainer = styled.div`
position: relative;
width: 100%;
height: 20px;
background-color: #221F2F;
border-radius: 44px;
margin-top: 13px;
`

const ProgressBar = styled.div`
transition: width 0.7s ease-in-out;
  width: ${({ progress }) => `${progress || 0}%`};
  height: 100%;
  background-color: var(--color-emphasis);
  border-radius: 44px;
`
const TitleCard = styled.span`
font-size: 1.125em;
font-family: var(--font-primary);
font-weight: var(--font-weight-bold);
color: var(--color-white-1);
line-height: 1.75em;
${'' /* cursor: pointer; */}
`
const ActualProgress = styled.span`
font-size: 0.9375em;
font-family: var(--font-primary);
font-weight: 900;
color: var(--color-white-1);
line-height: 1.75em;
`
const TotalProgress = styled.span`
font-size: 1.25em;
font-family: var(--font-primary);
font-weight: 900;
color: var(--color-white-1);
line-height: 1.75em;`

const Divider = styled.span`
font-size: 1.25em;
font-family: var(--font-primary);
font-weight: 900;
color: var(--color-white-1);
line-height: 1.75em;
position: relative;
margin: 0px 3px;
opacity: 0.5;
 `
const ProgressCard = ({ progress, id, ...props }) => {
  if (progress > 100) progress = 100
  return (
    <ProgressCardContainer id={id} {...props}>
      <ProgressCardHeader>
        <div><TitleCard>Progresso da Meta</TitleCard></div>
        <div><ActualProgress>{progress || 0}%</ActualProgress>
          <Divider>/</Divider>
          <TotalProgress>100%</TotalProgress>
        </div>
      </ProgressCardHeader>
      <ProgressBarContainer>
        <ProgressBar progress={progress}></ProgressBar>
      </ProgressBarContainer>
    </ProgressCardContainer>
  )
}

export default ProgressCard
