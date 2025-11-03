import Image from "next/image";
import styles from "./page.module.css";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Mission from "./components/Mission";
import Patients from "./components/Patients";
import Professionals from "./components/Professionals";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className={styles.page}>
      <Hero />
      <Features />
      <Mission />
      <Patients />
      <Professionals />
      <Footer />
    </div>
  );
}

