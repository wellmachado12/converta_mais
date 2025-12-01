import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import BaseModal from './BaseModal'
import HeaderButton from '../buttons/HeaderButton'
import OutlineDropdown from '../generic_elements/OutlineDropdown'
import DefaultDashboardInput from '../generic_elements/DefaultDashboardInput'
const MainContent = styled.div`
${'' /* border: 1px dashed red; */}
display: flex;
flex-direction: column;
align-items: center;
justify-content: flex-start;
width: 100%;
height: 100%;
`
const ModalForm = styled.form`
display: grid;
padding: 20px 0;
grid-template-columns: 1fr 1fr;
gap: 20px;
position: relative;
& > div > label {
  font-size: 1.25em;
  font-family: var(--font-primary);
  font-weight: var(--font-weight-bold);
  ${'' /* color: var(--color-text-light); */}
}
${'' /* border: 1px dashed red; */}

${'' /* border: 1px dashed red; */}
${'' /* display: flex;
flex-direction: column;
align-items: center;
justify-content: flex-start;
width: 100%;
height: 100%; */}
`

const LeadModal = ({title,subtitle, isOpen, setIsOpen, data = {}, type = 'create' }) => {
  console.log(data.name)
  console.log(type)
  const [campaign, setCampaign] = useState('');
  const [status, setStatus] = useState('');
  const [temperature, setTemperature] = useState('');
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [origin, setOrigin] = useState('');
  const [registeredAt, setRegisteredAt] = useState('');
  const [convertedAt, setConvertedAt] = useState('');

  useEffect(() => {
    if (type === 'edit' || type === 'view') {
      setId(data.id || "");
      setCampaign(data.campaign || "");
      setStatus(data.status || "");
      setTemperature(data.temperature || "");
      setName(data.name || "");
      setEmail(data.email || "");
      setPhone(data.phone || "");
      setOrigin(data.origin || "");
      setRegisteredAt(data.registeredAt || "");
      setConvertedAt(data.convertedAt || "");
    } else {
      setId("");
      setCampaign("");
      setStatus("");
      setTemperature("");
      setName("");
      setEmail("");
      setPhone("");
      setOrigin("");
      setRegisteredAt("");
      setConvertedAt("");
    }
  }, [data, type]);

  return (
    <BaseModal title={title} subtitle={subtitle} isOpen={isOpen} setIsOpen={setIsOpen} >
      <MainContent>
        <div className='d-flex gap-2 justify-content-start w-100'>
          <OutlineDropdown btnLabel={'Campanha'} itemValue={data.campaign}>
            <span className="dropdown-item">Campanha Qualquer de coisada Teste 1</span>
            <span className="dropdown-item">Campanha 2</span>
            <span className="dropdown-item">Campanha 3</span>
            <span className="dropdown-item">Campanha 4</span>
            <span className="dropdown-item">Campanha 5</span>
            <span className="dropdown-item">Campanha 6</span>
          </OutlineDropdown>
          <OutlineDropdown btnLabel={'Status'} itemValue={data.status}>
            <span className="dropdown-item">Em processo</span>
            <span className="dropdown-item">Convertido</span>
            <span className="dropdown-item">Perdido</span>
          </OutlineDropdown>
          <OutlineDropdown btnLabel={'Temperatura'} itemValue={data.temperature}>
            <span className="dropdown-item">Quente</span>
            <span className="dropdown-item">Morno</span>
            <span className="dropdown-item">Frio</span>
          </OutlineDropdown>
        </div>
        <div className='w-100'>
          <ModalForm>
            <div>
              <label>Nome</label>
              <DefaultDashboardInput disabled={type === 'view' ? true : false} value={name} onChange={(e) => setName(e.target.value)} placeholder={'Lead da Silva'} />
            </div>
            <div>
              <label>E-mail</label>
              <DefaultDashboardInput disabled={type === 'view' ? true : false} value={email} onChange={(e) => setEmail(e.target.value)} type={'email'} placeholder={'lead@mail.com'} />
            </div>
            <div>
              <label>Telefone</label>
              <DefaultDashboardInput disabled={type === 'view' ? true : false} value={phone} onChange={(e) => setPhone(e.target.value)} mask={'(00) 00000-0000'} placeholder={'(00) 00000-0000'} />
            </div>
            <div>
              <label>Origem</label>
              <DefaultDashboardInput disabled={type === 'view' ? true : false} value={origin} onChange={(e) => setOrigin(e.target.value)} placeholder={'Origem xyz'} />
            </div>
            <div>
              <label>Data de entrada</label>
              <DefaultDashboardInput disabled={type === 'view' ? true : false} value={registeredAt} onChange={(e) => setRegisteredAt(e.target.value)} type={'date'} />
            </div>
            <div>
              <label>Data de conversão</label>
              <DefaultDashboardInput disabled={type === 'view' ? true : false} value={convertedAt} onChange={(e) => setConvertedAt(e.target.value)} type={'date'} />
            </div>
          </ModalForm>
        </div>
      </MainContent>
      {type === 'create' && <>
        <HeaderButton>Adicionar</HeaderButton>
      </>}
      {/* <>
        <div>
          <HeaderButton>Editar</HeaderButton>
          <HeaderButton>Editar</HeaderButton>
        </div>
        <HeaderButton>Editar</HeaderButton>
      </> */}
    </BaseModal>
  )
}

export default LeadModal
