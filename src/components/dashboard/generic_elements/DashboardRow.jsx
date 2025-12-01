import React from 'react'
import styled from 'styled-components'

const Row = styled.div`
position: relative;
display: grid;
grid-template-columns: ${({ columns }) => columns || '1fr'};
margin-top: ${({ marginTop }) => marginTop || 0};
margin-bottom: ${({ marginBottom }) => marginBottom || 0};
gap: 20px;
width: 100%;
height: 100%;
${'' /* border: 1px solid red; */}
`
const DashboardRow = ({ children, columns, className, marginTop, marginBottom, id }) => {
  return (
    <Row id={id} columns={columns} className={className} marginTop={marginTop} marginBottom={marginBottom}>
      {children}
    </Row>
  )
}

export default DashboardRow
