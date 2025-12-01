import React from 'react'
import styled from 'styled-components'
import MaskInput from 'react-maskinput';


const StyledInput = styled.input`
font-size: 1em;
fonst-family: var(--font-primary);
font-weight: var(--font-weight-regular);
color: var(--color-white-1);
padding: 8px 15px;
background: var(--bg-app-contrast);
border-radius: 4px;
border: none;
&:focus{
  outline: none;
}
`
const Input = styled(MaskInput)`
font-size: 1em;
fonst-family: var(--font-primary);
font-weight: var(--font-weight-regular);
color: var(--color-white-1);
padding: 8px 15px;
background: var(--bg-app-contrast);
border-radius: 4px;
border: none;
&:focus{
  outline: none;
}
`
const InputContainer = styled.div`
position: relative;
display: flex;
flex-direction: row;
gap: 8px;
justify-content: center;
align-items: center;
${'' /* width: 100%; */}
height: 100%;
max-height: 42px;
border-radius: 24px;
${'' /* border: 1px solid red; */}
overflow: hidden;
padding-right: 10px;
background: var(--bg-app-contrast);
`
const Ico = styled.i`
position: relative;
left: -10px;
color: var(--color-white-1);
`
const DefaultDashboardInput = ({ placeholder, value, onChange, typeInput, type,disabled, mask = undefined }) => {
  return (
    <InputContainer>
      {mask ? (
        <Input disabled={disabled} type={type} value={value} onChange={onChange} placeholder={placeholder || "Buscar..."} maskChar=" " mask={mask} />
      ) : (
        <StyledInput disabled={disabled} type={type} value={value} onChange={onChange} placeholder={placeholder || "Buscar..."} />
      )

      }
      {typeInput === 'search' && <Ico className="fa-solid fa-magnifying-glass"></Ico>}
    </InputContainer>
  )
}

export default DefaultDashboardInput
