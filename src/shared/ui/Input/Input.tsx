import styled from 'styled-components';

export const Input = styled.input`
  width: 100%;
  height: 50px;

  border: 1px solid #e5e7eb;
  border-radius: 12px;

  padding: 0 16px;
  font-size: 16px;

  outline: none;

  &:focus {
    border-color: #2e7d32;
  }
`;