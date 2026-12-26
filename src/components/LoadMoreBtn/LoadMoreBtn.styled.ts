import styled from "styled-components";

export const Btn = styled.button`
  display: block;
  margin-left: auto;
  margin-right: auto;
  margin-top: 64px;
  padding: 16px 48px;
  border-radius: 12px;
  color: ${({ theme }) => theme.primaryText};
  background: ${({ theme }) => theme.primary};
  transition: background-color 250ms
    ${({ theme: { transitions } }) => transitions.cubic};

  &:hover,
  &:focus {
    background-color: ${({ theme }) => theme.secondary};
  }

  &:active {
    border: 2px solid rgba(18, 20, 23, 0.05);
  }

  font-size: 18px;
  font-weight: 700;
  line-height: 28px;
  letter-spacing: 0%;
`;
