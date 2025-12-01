import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import loginImage from '../assets/imagemlogin.jpg';
import 'react-toastify/dist/ReactToastify.css';

const LoginPageContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  height: 100vh;
  width: 100vw;
  background-color: #1a1a1a;
  color: white;
  margin: 0;
  padding: 0;
`;

const LeftSection = styled.div`
  background-image: url(${loginImage});
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
`;

const RightSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const LoginForm = styled.div`
  width: 360px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Logo = styled.h1`
  font-size: 2rem;
  margin-bottom: 2rem;
`;

const TabContainer = styled.div`
  display: flex;
  margin-bottom: 2rem;
  background-color: #2a2a2a;
  border-radius: 8px;
  padding: 5px;
`;

const Tab = styled.div`
  padding: 0.8rem 2.5rem;
  cursor: pointer;
  border-radius: 8px;
  background-color: ${props => (props.active ? '#3d3d3d' : 'transparent')};
  color: ${props => (props.active ? 'white' : 'grey')};
  font-weight: bold;
`;

const Input = styled.input`
  width: 100%;
  padding: 1rem;
  margin-bottom: 1rem;
  border-radius: 8px;
  border: 1px solid #333;
  background-color: #2a2a2a;
  color: white;
  box-sizing: border-box;
`;

const ForgotPassword = styled.a`
  color: #aaa;
  text-decoration: none;
  margin-bottom: 2rem;
  font-size: 0.9rem;
  align-self: flex-end;
`;

const Button = styled.button`
  width: 100%;
  padding: 1rem;
  border-radius: 8px;
  border: none;
  background-color: #AFFF33;
  color: black;
  font-weight: bold;
  cursor: pointer;
`;

const PageLogin = () => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async () => {
    const url = isLoginMode
      ? 'http://localhost:5000/api/auth/login'
      : 'http://localhost:5000/api/auth/register';

    const payload = isLoginMode
      ? { email, password }
      : { name, email, password };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        // Try to parse the error message as text
        const errorText = await response.text();
        // If the error text can be parsed as JSON, use the message from it
        try {
          const errorJson = JSON.parse(errorText);
          throw new Error(errorJson.msg || 'Something went wrong');
        } catch (e) {
          // Otherwise, use the raw text as the error message
          throw new Error(errorText || 'Something went wrong');
        }
      }

      const data = await response.json();

      toast.success(isLoginMode ? 'Login bem-sucedido!' : 'Registro bem-sucedido!');
      localStorage.setItem('token', data.token);
      setTimeout(() => {
        navigate('/dashboard'); // Redirect to dashboard after a short delay
      }, 2000);


    } catch (error) {
      toast.error(error.message);
      console.error('Authentication error:', error.message);
    }
  };


  return (
    <LoginPageContainer>
      <LeftSection />
      <RightSection>
        <LoginForm>
          <Logo>CONVERTA+</Logo>
          <TabContainer>
            <Tab active={isLoginMode} onClick={() => setIsLoginMode(true)}>Login</Tab>
            <Tab active={!isLoginMode} onClick={() => setIsLoginMode(false)}>Registro</Tab>
          </TabContainer>
          {!isLoginMode && <Input type="text" placeholder="Nome" value={name} onChange={(e) => setName(e.target.value)} />}
          <Input type="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input type="password" placeholder="Senha" value={password} onChange={(e) => setPassword(e.target.value)} />
          {isLoginMode && <ForgotPassword href="#">Esqueceu sua senha? Clique Aqui</ForgotPassword>}
          <Button onClick={handleSubmit}>{isLoginMode ? 'Entrar' : 'Registrar'}</Button>
        </LoginForm>
      </RightSection>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </LoginPageContainer>
  );
};

export default PageLogin;
