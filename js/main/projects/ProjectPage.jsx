import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import ProjectContent from "./ProjectContent";
import pagesData from "../../../includes/project-data.json";
import ErrorBoundary from "../components/ErrorBoundary";

function App() {
  const [currentPageData, setCurrentPageData] = useState(null);
  const [dataState, setDataState] = useState("LOADING");
  const [nextiousPage, setNextiouspage] = useState("");

  useEffect(() => {
    const loadPage = () => {
      const path = window.location.hash.substring(1); // Remove the '#' from the hash
      const page = pagesData.find((p) => p.id === path);
      if (!page) {
        setDataState("ERROR");
        return;
      }
      setCurrentPageData(page);
      const currentId = pagesData.findIndex((p) => p.id === page.id);
      const nextPage = pagesData[(currentId + 1) % pagesData.length].id;
      setNextiouspage(nextPage);
      setDataState("SUCCESS");
    };

    loadPage();
    window.addEventListener("hashchange", loadPage);
    return () => window.removeEventListener("hashchange", loadPage);
  }, []);

  return (
    <ErrorBoundary>
      <>
        {dataState === "SUCCESS" && currentPageData !== null && (
          <ProjectContent pageData={currentPageData} nextPage={nextiousPage} />
        )}
        {dataState === "ERROR" && (
          <div className="project-not-found">
            <h2>Project not found</h2>
            <p>
              The project you are looking for does not exist or may have been moved. <a href="/works">View all works</a>.
            </p>
          </div>
        )}
      </>
    </ErrorBoundary>
  );
}

const renderApp = () => {
  const container = document.getElementById("root");
  if (container) {
    const root = createRoot(container);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  } else {
    console.error("Element with your root id is not found");
  }
};

document.addEventListener("DOMContentLoaded", renderApp);
