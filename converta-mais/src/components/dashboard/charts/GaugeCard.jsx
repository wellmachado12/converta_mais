import React from 'react'
import styled from 'styled-components'

const GaugeContainer = styled.div`
width: 100%;
height: 100%;
display: flex;
flex-direction: column;
justify-content: flex-start;
align-items: center;
border-radius: 16px;
padding-bottom: 20px;
background-color: var(--color-bg-card); 
`

const Header = styled.div`
display: flex;
position: relative;
flex-direction: column;
width: 100%;
padding: 0px 20px;
padding-top: 10px;
line-height: 1.75em;
align-items: start;

.h-title {
  font-size: 1.125em;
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
const GaugeCard = ({
  size = 200,
  backgroundStrokeWidth = 20,
  progressStrokeWidth = 30,
  min = 0,
  max = 1000,
  actualValue = 0,
  backgroundColor = "#221F2F",
  progressColor = "#84CA37",
  label,
  id
}) => {
  const extraSpace = progressStrokeWidth / 2;
  const radius = (size - Math.max(backgroundStrokeWidth, progressStrokeWidth)) / 2;
  const circumference = 2 * Math.PI * radius;
  const cy = size / 2 + extraSpace;

  let percentage = ((actualValue - min) / (max - min)) * 100;
  percentage = Math.max(0, Math.min(percentage, 100)); // garante que fique entre 0 e 100
  percentage = Math.round(percentage);

  // Se percentage = 0, o offset esconde totalmente o progresso
  const offset = circumference * (1 - percentage / 100);

  return (
    <GaugeContainer id={id}>
      <Header>
        <span className='h-title'>Funil de vendas</span>
        <span className='h-subtitle'>Faturamento</span>
      </Header>
      <div>
        <svg
          width={size}
          height={size / 2 + extraSpace * 2}
          viewBox={`0 0 ${size} ${size / 2 + extraSpace * 2}`}
        >
          {/* Fundo do gauge */}
          <circle
            cx={size / 2}
            cy={cy}
            r={radius}
            fill="transparent"
            stroke={backgroundColor}
            strokeWidth={backgroundStrokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={circumference / 2}
            transform={`rotate(-180 ${size / 2} ${cy})`}
            strokeLinecap="round"
          />

          {/* Progresso (desaparece no 0%) */}
          {percentage > 0 && (
            <circle
              cx={size / 2}
              cy={cy}
              r={radius}
              fill="transparent"
              stroke={progressColor}
              strokeWidth={progressStrokeWidth}
              strokeDasharray={circumference}
              strokeDashoffset={offset + circumference / 2}
              transform={`rotate(-180 ${size / 2} ${cy})`}
              strokeLinecap="round"
            />
          )}

          {/* Texto */}
          <text
            x="50%"
            y={cy - 30}
            textAnchor="middle"
            dy="0.3em"
            fontSize="0.9em"
            fill="var(--color-muted-white)"
            fontWeight={"bold"}
            fontFamily='var(--font-primary)'
          >
            {label || "Valor/mês"}
          </text>
          <text
            x="50%"
            y={cy}
            textAnchor="middle"
            dy="0.3em"
            fontSize="1.2em"
            fill="var(--color-white-1)"
            fontWeight={"bold"}
            fontFamily='var(--font-primary)'
          >
            {/* {percentage}% */}
            {(actualValue).toLocaleString('pt-br', { style: 'currency', currency: 'BRL' })}
          </text>
        </svg>
      </div>
    </GaugeContainer>
  );
};

export default GaugeCard
