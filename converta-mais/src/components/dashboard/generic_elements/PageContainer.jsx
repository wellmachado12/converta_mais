import React from 'react'
import styled from 'styled-components'

const Container = styled.div`
position: relative;
width: 100%;
${'' /* height: 100%; */}
${'' /* border: 1px solid red; */}
margin-top: -60px; 
`

const PageContainer = ({children}) => {
  return (
    <Container>
      {children}
    </Container>
  )
}

export default PageContainer
