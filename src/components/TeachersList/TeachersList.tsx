import { useEffect, FC, useState } from "react";
import { useSelector } from "react-redux";
import { animateScroll as scroll } from "react-scroll";
import { useAppDispatch } from "src/redux/store";
import { fetchTeachers } from "src/redux/teachers/operations";
import {
  filterTeachers,
  selectFilters,
} from "src/redux/teachers/filter-selectors";
import {
  selectHasMore,
  selectIsLoading,
  selectTeachers,
} from "src/redux/teachers/teachers-selectors";

import { EmptyTopic, TeachersListWrapper } from "./TeachersList.styled";
import { TeachersListItem } from "../TeachersListItem";
import { Teacher } from "src/types";
import { LoadMoreBtn } from "../LoadMoreBtn";
import { Loader } from "../Loader";

export const TeachersList: FC = () => {
  const { language, level, price } = useSelector(selectFilters);
  const teachersList = useSelector(selectTeachers);
  const isLoading = useSelector(selectIsLoading);
  const hasMore = useSelector(selectHasMore);
  const [filteredTeachers, setFilteredTeachers] = useState<Teacher[]>([]);
  const [showModal, setShowModal] = useState(false);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!teachersList.length) dispatch(fetchTeachers());
  }, [dispatch, teachersList]);

  useEffect(() => {
    if (language || level || price) {
      const filteredTeachers = filterTeachers(teachersList, {
        language,
        level,
        price,
      });
      setFilteredTeachers(filteredTeachers);
    } else {
      setFilteredTeachers(teachersList);
    }
  }, [language, level, teachersList, price]);

  const filterSet = language || level || price;

  const toggleModal = () => {
    setShowModal(!showModal);
  };

  const loadMore = async () => {
    await dispatch(fetchTeachers());

    scroll.scrollMore(200 * 2, {
      duration: 200,
      smooth: "easeInOutSine",
    });
  };

  const showLoadMoreBtn = filteredTeachers.length > 0 && hasMore && !filterSet;

  return (
    <>
      {isLoading && !hasMore && <Loader />}

      <TeachersListWrapper>
        <ul>
          {filteredTeachers.length > 0
            ? filteredTeachers.map(teacher => (
                <TeachersListItem
                  close={toggleModal}
                  key={teacher.id}
                  teacher={teacher}
                />
              ))
            : !isLoading && (
                <EmptyTopic>
                  No teachers found, try change filters 😢
                </EmptyTopic>
              )}
        </ul>

        {showLoadMoreBtn && (
          <LoadMoreBtn handleLoad={loadMore} loading={isLoading} />
        )}
      </TeachersListWrapper>
    </>
  );
};
