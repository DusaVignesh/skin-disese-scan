import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = ({ children, hideNav, hideFooter }: { children: ReactNode; hideNav?: boolean; hideFooter?: boolean }) => (
  <div className="min-h-screen flex flex-col">
    {!hideNav && <Navbar />}
    <main className="flex-1">{children}</main>
    {!hideFooter && <Footer />}
  </div>
);

export default Layout;
