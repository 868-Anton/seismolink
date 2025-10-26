import { useState } from "react";
import AnalyzePage from "./pages/Analyze";
import LearningPage from "./pages/Learning";
import InfoPage from "./pages/Info";

function App() {
   const [currentPage] = useState("analyze");

   const renderPage = () => {
      switch (currentPage) {
         case "analyze":
            return <AnalyzePage />;
         case "learning":
            return <LearningPage />;
         case "info":
            return <InfoPage />;
         default:
            return <AnalyzePage />;
      }
   };

   return renderPage();
}

export default App;
