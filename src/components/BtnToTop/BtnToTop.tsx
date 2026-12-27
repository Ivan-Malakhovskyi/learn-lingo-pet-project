import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";
import { BtnStyled } from "./BtnToTop.styled";

export const BtnToTop = () => {
  const [showBtn, setShowBtn] = useState(false);

  useEffect(() => {
    const handleScrollToTop = () => {
      setShowBtn(window.scrollY !== 0);
    };

    window.addEventListener("scroll", handleScrollToTop);

    return () => window.removeEventListener("scroll", handleScrollToTop);
  }, []);

  const handleScroll = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <BtnStyled
      $showBtn={showBtn}
      type="button"
      aria-label="To top"
      onClick={handleScroll}
    >
      <FaArrowUp width={16} height={16} />
    </BtnStyled>
  );
};
