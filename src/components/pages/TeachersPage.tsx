import { FC } from "react";
import { TeachersList } from "../TeachersList";
import {
  Container,
  SectionFormContainer,
} from "../SharedLayout/SharedLayout.styled";
import { Filters } from "../Filters";

const TeachersPage: FC = () => {
  return (
    <>
      <SectionFormContainer>
        <Container containerwidth={1216}>
          <Filters />
          <TeachersList />
        </Container>
      </SectionFormContainer>
    </>
  );
};

export default TeachersPage;
