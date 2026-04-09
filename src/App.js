import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import DataEngineeringService from "./components/DataEngineeringService";

function App() {
  return (
    <div>
      <Header />

      <main>
        <DataEngineeringService />
      </main>

      <Footer />
    </div>
  );
}

export default App;