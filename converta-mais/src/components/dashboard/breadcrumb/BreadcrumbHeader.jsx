import React from 'react'
import styled from 'styled-components'

const Breadcrumb = styled.div`
display: flex;
flex-direction: column;
justify-content: start;
${'' /* gap: 11px; */}
font-size: 1.125em;
font-family: var(--font-primary);
${'' /* font-weight: var(--font-weight-medium); */}
color: var(--color-text-light);
${'' /* cursor: pointer; */}
`

const WelcomeText = styled.span`
display: inline-block;
margin-top: -5px;
font-size: 1.125em;
color: var(--color-sub-white-1);
font-weight: var(--font-weight-light);
`

const OldPagesTitle = styled.span`
color: var(--color-white-1);
padding-right: 5.5px;
`
const LastPageTitle = styled.span`
padding-left: 5.5px;
color: var(--color-emphasis);
`
const BreadcrumbContainer = styled.div`
font-weight: var(--font-weight-bold);
font-size: 2.100em;
`
const BreadcrumbHeader = ({ oldPages, lastPage, userName, gender, id }) => {
  return (
    <Breadcrumb id={id}>
      <BreadcrumbContainer>
        <span>
          <OldPagesTitle>{oldPages}</OldPagesTitle>/<LastPageTitle>{lastPage}</LastPageTitle></span>
      </BreadcrumbContainer>

      <WelcomeText>Bem-vind{gender == 'm' ? 'o' : 'a'} {userName}</WelcomeText>

    </Breadcrumb>
  )
}

export default BreadcrumbHeader
