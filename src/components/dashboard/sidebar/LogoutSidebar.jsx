import React from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

const LogoutSidebarDiv = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: start;
  padding-left: 20px;
  gap: 16px;
  padding-top: 24px;
  padding-bottom: 24px;
  border-top: 1px solid var(--color-bg-menu-item-hover);
  cursor: pointer; /* Add cursor pointer to indicate it's clickable */
`;

const LogoutSidebarIcon = styled.i`
  font-size: 1.325em;
  transform: rotate(180deg);
`;

const LabelItem = styled.span`
  display: flex;
  justify-content: center;
  align-items: center !important;
  text-align: center !important;
  font-size: 1.125em;
  font-family: var(--font-primary);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-primary);
  line-height: 1.75em;
  gap: 8px;
  margin-left: 12px;
`;

const LogoutSidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/'); // Navigate to the root path for the login page
  };

  return (
    <LogoutSidebarDiv onClick={handleLogout}>
      <LabelItem>
        <LogoutSidebarIcon className="fa-solid fa-arrow-right-from-bracket"></LogoutSidebarIcon>
        <span style={{ fontSize: ' 1.125em' }}>
          Sair
        </span>
      </LabelItem>
    </LogoutSidebarDiv>
  );
};

export default LogoutSidebar;
