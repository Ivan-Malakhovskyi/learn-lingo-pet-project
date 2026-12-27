import styled from "styled-components";

export const BtnStyled = styled.button<{ $showBtn: boolean }>`
  position: fixed;
  width: 3rem;
  height: 3rem;
  right: 1rem;
  padding: 0.5rem;
  bottom: 1rem;
  border-radius: 50%;
  background-color: ${({ theme }) => theme.primary};
  display: flex;
  justify-content: center;
  align-items: center;

  display: ${({ $showBtn }) => ($showBtn ? "block" : "")};
  opacity: ${({ $showBtn }) => ($showBtn ? 1 : 0)};
  transform: ${({ $showBtn }) =>
    $showBtn ? "translateY(0)" : "translateY(2.5rem)"};
  visibility: ${({ $showBtn }) => ($showBtn ? "visible" : "hidden")};
  transition:
    opacity 250ms ${({ theme: { transitions } }) => transitions.cubic},
    transform 250ms ${({ theme: { transitions } }) => transitions.cubic},
    visibility 250ms ${({ theme: { transitions } }) => transitions.cubic},
    background-color 250ms ${({ theme: { transitions } }) => transitions.cubic};

  @media screen and (min-width: 1024px) {
    right: 4rem;
    bottom: 2rem;
  }

  &:hover,
  &:focus,
  &:active {
    background-color: ${({ theme }) => theme.secondary};
  }
`;
