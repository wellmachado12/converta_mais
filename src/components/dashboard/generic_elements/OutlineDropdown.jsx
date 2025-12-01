import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';

const Container = styled.div`
  position: relative;
  width: 100%;
`;

const Button = styled.button`
  position: relative;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 0px 15px;
  width: 100%;
  height: 42px;
  border-radius: 8px; /* Combinando com o estilo dos Inputs */
  border: 1px solid var(--color-bg-menu-item-hover); /* Combinando com o estilo dos Inputs */
  color: var(--color-white-1); /* << CORRIGIDO */
  background-color: var(--color-bg-card); /* Combinando com o estilo dos Inputs */
  text-align: left;

  span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    display: block;
  }

  i {
    color: var(--color-emphasis);
  }
`;

const ContainerDropdownMenu = styled.div`
  transition: opacity 0.2s ease-in-out, transform 0.2s ease-in-out;
  position: absolute;
  display: block;
  box-sizing: border-box;
  top: 100%;
  left: 0;
  right: 0;
  max-height: 200px;
  overflow-y: auto;
  border-radius: 8px;
  background-color: var(--color-bg-card);
  z-index: 2000; /* Aumentado para garantir que fique sobre o modal */
  border: 1px solid var(--color-bg-menu-item-hover);
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
  opacity: ${({ $isOpen }) => ($isOpen ? '1' : '0')};
  transform: ${({ $isOpen }) => ($isOpen ? 'translateY(5px)' : 'translateY(0px)')};
  pointer-events: ${({ $isOpen }) => ($isOpen ? 'auto' : 'none')};

  .dropdown-item {
    position: relative;
    padding: 10px 15px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    display: block;
    cursor: pointer;
    color: var(--color-white-1); /* << CORRIGIDO */

    &:hover {
      background-color: var(--color-bg-menu-item-hover);
    }

    &.active {
      background-color: var(--color-emphasis);
      color: var(--color-bg-main); /* << CORRIGIDO */
    }
  }
`;

const OutlineDropdown = ({ options, onSelect, selectedOption, placeholder }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const handleSelect = (option) => {
    if (onSelect) {
      onSelect(option);
    }
    setIsOpen(false);
  };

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
      <Button type="button" onClick={() => setIsOpen(!isOpen)}>
        <span title={selectedOption || placeholder}>
          {selectedOption || placeholder}
        </span>
        <i className="fa-solid fa-chevron-down"></i>
      </Button>
      <ContainerDropdownMenu $isOpen={isOpen}>
        {(options || []).map((option, index) => (
          <div
            key={index}
            className={`dropdown-item ${option === selectedOption ? 'active' : ''}`}
            onClick={() => handleSelect(option)}
          >
            {option}
          </div>
        ))}
      </ContainerDropdownMenu>
    </Container>
  );
};

export default OutlineDropdown;
