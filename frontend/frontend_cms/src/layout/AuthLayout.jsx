import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 flex ">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
