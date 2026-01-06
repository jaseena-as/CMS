import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

export default function MainLayout() {
  return (
    <>
      <Header />
      <main className="bg-[#faf9f6]">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
 