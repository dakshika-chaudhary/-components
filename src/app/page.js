import Image from "next/image";
import styles from "./page.module.css";
import Sidebar from "./components/Sidebar/Sidebar.jsx";
import Navbar from "./components/Sidebar/Navbar.jsx";

export default function Home() {
  return (
     <div className="main-wrapper">
      <Navbar/>
      {/* <Sidebar /> */}
     
    </div>
  );
}
