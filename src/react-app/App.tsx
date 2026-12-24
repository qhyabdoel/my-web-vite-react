import { useEffect } from "react";
import About from "./components/About";
import ArticleView from "./components/ArticleView";
import Articles from "./components/Articles";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Nav from "./components/Nav";
import Projects from "./components/Projects";
import { articles, profile } from "./data/content";
import { useHashRoute } from "./hooks/useHashRoute";
import "./App.css";

function getPageTitle(path: string): string {
  const articleMatch = /^\/articles\/([^/]+)$/.exec(path);
  if (articleMatch) {
    const article = articles.find((item) => item.slug === articleMatch[1]);
    return article ? `${article.title} — ${profile.name}` : `Not found — ${profile.name}`;
  }
  if (path === "/articles") return `Articles — ${profile.name}`;
  if (path === "/projects") return `Projects — ${profile.name}`;
  if (path === "/about") return `About — ${profile.name}`;
  return `${profile.name} — ${profile.role}`;
}

function App() {
  const path = useHashRoute();

  useEffect(() => {
    document.title = getPageTitle(path);
  }, [path]);

  let page;
  if (path === "/articles") {
    page = <Articles />;
  } else if (path.startsWith("/articles/")) {
    page = <ArticleView slug={decodeURIComponent(path.slice("/articles/".length))} />;
  } else if (path === "/projects") {
    page = <Projects />;
  } else if (path === "/about") {
    page = <About />;
  } else {
    page = <Home />;
  }

  return (
    <div className="site-shell">
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          const main = document.getElementById("main");
          main?.focus();
          main?.scrollIntoView();
        }}
      >
        Skip to content
      </a>
      <Nav path={path} />
      <main className="container main-content" id="main" tabIndex={-1}>
        {page}
      </main>
      <Footer />
    </div>
  );
}

export default App;
