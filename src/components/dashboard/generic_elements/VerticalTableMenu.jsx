import React, { useEffect, useRef } from 'react'
import styled from 'styled-components'

const Container = styled.span`
  position: relative;
`
const VerticalIcon = styled.i`
cursor: pointer
`

const ContainerMenu = styled.div`
position: absolute;
display: ${({ $isOpen }) => $isOpen ? 'flex' : 'none'};
${'' /* min-width: 150px; */}
right: 0px;
top: 20px;
flex-direction: column;
background-color: #3F3F3F;
border-radius: 4px;
z-index: 999;
background-color: var(--color-bg-main);
color: var(--color-text-primary);
box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.08);
.dropdown-item{
  text-align: left;
  position: relative;
  padding: 5px 20px;
  max-width: 250px;
  white-space: nowrap;       /* impede a quebra de linha */
  overflow: hidden;          /* esconde o texto que passa do limite */
  text-overflow: ellipsis;   /* adiciona os "..." */
  display: block;            /* precisa ser um elemento com display block/inline-block */
  cursor: pointer;
  border-bottom: 1px solid rgba(0,0,0,0.1);
  &:hover{
    background-color: var(--color-bg-menu-item-hover);
  }
}
${'' /* display: none; */}

`

const VerticalTableMenu = ({onClickEdit, onClickDelete, onClickView}) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const containerRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <Container ref={containerRef}>
      <VerticalIcon onClick={() => setIsOpen(!isOpen)} className="fa-solid fa-ellipsis-vertical"></VerticalIcon>
      <ContainerMenu $isOpen={isOpen}>
        <span onClick={onClickView} className='dropdown-item'>Visualizar</span>
        <span onClick={onClickEdit} className='dropdown-item'>Editar</span>
        <span onClick={onClickDelete} className='dropdown-item'>Excluir</span>
      </ContainerMenu>
    </Container>
  )
}

export default VerticalTableMenu
