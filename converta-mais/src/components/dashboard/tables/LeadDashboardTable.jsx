import React from 'react'
import styled from 'styled-components'
import HeaderButton from '../buttons/HeaderButton'
import Input from '../generic_elements/DefaultDashboardInput'
import VerticalTableMenu from '../generic_elements/VerticalTableMenu'
import LeadModal from '../modals/LeadModal'

const DashboardTableContainer = styled.div`
position: relative;
width: 100%;
height: fit-content;
${'' /* border: 1px dashed red; */}
border-radius: 16px;
background-color: var(--color-bg-card);
`

const TitleContainer = styled.div`
display: flex;
position: relative;
flex-direction: column;
line-height: 1.75em;

.h-title {
  font-size: 2em;
  font-family: var(--font-primary);
  font-weight: var(--font-weight-bold);
  color: var(--color-white-1);
  line-height: 1.75em;
}
.h-subtitle {
  font-size: 0.875em;
  font-family: var(--font-primary);
  font-weight: var(--font-weight-regular);
  color: var(--color-muted-white);
  line-height: 1.75em;
  margin-top: -10px
}

`

const Header = styled.div`
position: relative;
width: 100%;
height: 100%;
display: flex;
align-items: center;
justify-content: space-between;
flex-direction: Row;
padding: 10px 20px;
line-height: 1.75em;
`

const SearchContainer = styled.div`
display: flex;
position: relative;
align-items: center;
justify-content: center;
flex-direction: Row;
height: 100%;
gap: 10px;
line-height: 1.75em;
`

const Footer = styled.div`   
height: 30px;
font-family: var(--font-primary);
display: flex;
cursor: pointer;
justify-content: center;
align-items: center;
color: var(--color-text-light);
background: var(--bg-app-contrast);
border-radius: 0px 0px 16px 16px;
`

const Table = styled.table`
width: 100%;
thead{
  tr{
    th{
      padding: 15px;
      color: var(--color-white-1);
      background-color: var(--bg-app-contrast);
    }
  }
}
tbody{
  tr{
    td{
      padding: 15px;
      border-bottom: 1px solid var(--bg-app-contrast);
    }
  }
}
`

const TdName = styled.td`
display: flex;
flex-direction: column;
align-items: start;
justify-content: center;
gap: 10px;
line-height: 1.75em;
span:nth-child(1){
  font-size: 1em;
  font-family: var(--font-primary);
  font-weight: var(--font-weight-regular);
  color: var(--color-white-1);
  line-height: 1.75em;
}
span:nth-child(2){
  font-size: 0.875em;
  font-family: var(--font-primary);
  font-weight: var(--font-weight-regular);
  color: var(--color-muted-white);
  line-height: 1.75em;
  margin-top: -18px
}
`

const Temperature = styled.span`
position: relative;
display: flex;
justify-content: center;
max-width: 110px;
width: 100%;
height: fit-content;
font-size: 0.875em;
border-radius: 44px;
border: 2px solid #ffffffff;
padding: 4px 12px;

&.quente{
border: 2px solid #E9573E;
color: #E9573E;
}
&.frio{
  
color: #3CADD9;
border: 2px solid #3CADD9;
}
&.morno{
border: 2px solid #FFCE56;
color: #FFCE56;

}
&.convertido{
border: 2px solid #85D62B;
color: #85D62B;
}
`
const TrTableBody = styled.tr`
position: relative;
color: var(--color-white-1);
`
const VerticalMenu = styled.i`
cursor: pointer;
`

const LeadDashboardTable = ({ registers = [], id }) => {
  // const [openCreateLeadModal, setOpenCreateLeadModal] = React.useState(false);
  // const [openEditLeadModal, setOpenEditLeadModal] = React.useState(false);
  const [search, setSearch] = React.useState('');
  const [lead, setLead] = React.useState({});
  const [LeadModalTitle, setLeadModalTitle] = React.useState('');
  const [LeadSubtitleModal, setLeadSubtitleModal] = React.useState('');
  const [openLeadModal, setOpenLeadModal] = React.useState(false);
  const [typeModal, setTypeModal] = React.useState('create');
  const filtered = registers.filter(lead => lead.name.toLowerCase().includes(search.toLowerCase()))

  // function editLead(lead) {
  //   setOpenEditLeadModal(true);
  //   setLead(lead);
  // }

  function toggleModal(lead, type) {
    if (type === 'create') {
      setLeadModalTitle('Cadastrar Lead');
      setLeadSubtitleModal('Cadastrar um novo Lead');
      setOpenLeadModal(true);
      setTypeModal('create');
      return;
    }
    if (type === 'edit') {
      setLeadModalTitle('Editar Lead');
      setLeadSubtitleModal('Editar Lead atual');
      setOpenLeadModal(true);
      setTypeModal('edit');
      setLead(lead);
      return;
    }
    if (type === 'view') {
      setLeadModalTitle('Visualizar Lead');
      setLeadSubtitleModal('Visualizar Lead atual');
      setOpenLeadModal(true);
      setTypeModal('view');
      setLead(lead);
      return;
    }
  }

  // useEffect(() => {
  //   console.log(lead);
  // }, [lead]);
  return (
    <DashboardTableContainer id={id}>
      <Header>
        <TitleContainer>
          <span className='h-title'>Leads</span>
          <span className='h-subtitle'>Acompanhe de perto os Leads da sua campanha</span>
        </TitleContainer>
        <SearchContainer>
          <Input type="text" placeholder="Buscar leads" typeInput="search" value={search} onChange={(e) => setSearch(e.target.value)} />
          <HeaderButton onClick={() => toggleModal({}, 'create')}>Adicionar</HeaderButton>
        </SearchContainer>
      </Header>
      <Table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Telefone</th>
            <th>E-mail</th>
            <th className='d-flex justify-content-center align-items-center'>Temperatura</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {registers.length == 0 || filtered.length == 0 && <tr><td className='text-center text-muted' colSpan={5}>Nenhum Lead Encontrado</td></tr>}

          {registers.length > 0 && filtered.map((lead, index) => (

            <TrTableBody key={index}>
              <TdName>
                <span>{lead.name}</span>
                <span><i className="fa-regular fa-clock"></i> Cadastrado há {lead.registered}</span>
              </TdName>
              <td>
                <span>{lead.phone}</span>
              </td>
              <td>
                <span>{lead.email}</span>
              </td>
              <td className=''>
                <Temperature className={(lead.temperature).toLowerCase()}>{lead.temperature}</Temperature>
              </td>
              <td>
                {/* <VerticalTableMenu
                  onClickEdit={() => { editLead(lead) }}
                  onClickDelete={() => { alert('delete') }}
                  onClickView={() => { alert('view') }} /> */}
                <VerticalTableMenu
                  onClickEdit={() => { toggleModal(lead, 'edit') }}
                  onClickDelete={() => { alert('delete') }}
                  onClickView={() => toggleModal(lead, 'view')} />
              </td>
            </TrTableBody>
          ))

          }

        </tbody>
      </Table>
      <Footer>
        <span>Ver Todos</span>
      </Footer>

      <LeadModal isOpen={openLeadModal} data={lead || {}} type={typeModal} title={LeadModalTitle} subtitle={LeadSubtitleModal} setIsOpen={() => setOpenLeadModal(false)} />
    </DashboardTableContainer>
  )
}

export default LeadDashboardTable
