import { FC } from "react";
import { Btn } from "./LoadMoreBtn.styled";
import { Loader } from "../Loader";

interface ILoadMoreBtnProps {
  content?: string;
  handleLoad: () => void;
  loading?: boolean;
}

export const LoadMoreBtn: FC<ILoadMoreBtnProps> = ({
  content = "Load more",
  handleLoad,
  loading = false,
}) => {
  return (
    <Btn type="button" onClick={handleLoad}>
      {loading ? <Loader width={30} height={30} /> : content}
    </Btn>
  );
};
