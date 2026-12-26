import { FC, Suspense } from "react";
import { Outlet } from "react-router-dom";
import { Header } from "../Header";
import { Loader } from "../Loader";

export const SharedLayout: FC = () => {
  return (
    <>
      <Header />

      <Suspense fallback={<Loader />}>
        <main>
          <Outlet />
        </main>
      </Suspense>
    </>
  );
};
