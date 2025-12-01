import React from 'react'
import styled from 'styled-components'

const Container = styled.div`
position: relative;
width: 100%;
height: 100%;
border: 1px solid red;  
`

const OutlineButton = ({ children }) => {
  return (
    <div>
      <span>{children}</span>
    </div>
  )
}

export default OutlineButton
