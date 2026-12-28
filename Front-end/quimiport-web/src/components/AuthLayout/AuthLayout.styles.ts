import styled from 'styled-components';
import { breakpoints } from '../../styles/breakpoints';

export const Container = styled.main`
  display: flex;
  min-height: 100vh;
  min-height: 100dvh;
  width: 100%;

  @media (max-width: ${breakpoints.tablet}) {
    flex-direction: column;
  }
`;

export const BrandPanel = styled.section`
  flex: 0 0 47%;
  background-color: #445c0a;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;

  @media (max-width: ${breakpoints.laptop}) {
    flex: 0 0 40%;
  }

  @media (max-width: ${breakpoints.tablet}) {
    flex: none;
    padding: 2rem 1.5rem;
  }
`;

export const FormPanel = styled.section`
  flex: 1;
  background-color: #353535;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;

  @media (max-width: ${breakpoints.tablet}) {
    padding: 2rem 1.25rem;
  }
`;

export const Title = styled.h2`
  color: #ffffff;
  font-size: 2rem;
  font-weight: 400;
  margin-bottom: 3rem;

  @media (max-width: ${breakpoints.tablet}) {
    font-size: 1.75rem;
    margin-bottom: 1.75rem;
  }
`;
