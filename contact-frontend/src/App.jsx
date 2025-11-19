import React from "react";
import Header from "./components/Header";
import Home from "./pages/Home";
import Footer from "./components/Footer";

export default function App(){
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <Home />
      </main>
      <Footer />
    </>
  );
}
