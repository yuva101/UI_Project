import { useState } from "react";
import Navbar from "./components/Navbar";
import ContactHero from "./components/ContactHero";
import ContactDetails from "./components/ContactDetails";
import ContactForm from "./components/ContactForm";
import RecordsTable from "./components/RecordsTable";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import "./App.css";
import "./components/Footer.css";

export default function App() {
  const [records, setRecords] = useState([]);

  const handleSubmit = data => setRecords([...records, data]);

  return (
    <>
      <Navbar />

      <ContactHero />
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
        <ContactDetails />
        <ContactForm onSubmit={handleSubmit} />
      </section>
      <RecordsTable records={records} />
      <CTASection />
      <Footer />
    </>
  );
}
