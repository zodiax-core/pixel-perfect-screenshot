import { useRef, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Flower2, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import batAsset from "@/assets/gothic-bat.png.asset.json";
import catAsset from "@/assets/kawaii-cat.svg.asset.json";
import rabbitAsset from "@/assets/kawaii-rabbit.svg.asset.json";

type SearchMode = "name" | "id";
type Theme = "female" | "male";
type NavItem = "home" | "explorer" | "services" | "memorials";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Digital Graveyard | Find a resting place" },
      {
        name: "description",
        content:
          "Explore cemetery locations, find grave records and arrange services with care.",
      },
      { property: "og:title", content: "Digital Graveyard | Memorial Search" },
      {
        property: "og:description",
        content:
          "A gentle place to explore cemetery locations, find grave records and arrange services with care.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [theme, setTheme] = useState<Theme>("female");
  const [searchMode, setSearchMode] = useState<SearchMode>("name");
  const [activeAction, setActiveAction] = useState<"cemeteries" | "services">("cemeteries");
  const [activeNav, setActiveNav] = useState<NavItem>("home");
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  function focusSearch(mode: SearchMode = "name") {
    setSearchMode(mode);
    inputRef.current?.focus();
  }

  function handleNavigation(item: NavItem) {
    setActiveNav(item);
    setMessage("");

    if (item === "explorer") {
      focusSearch();
    } else if (item === "services") {
      setActiveAction("services");
    } else if (item === "memorials") {
      focusSearch();
      setMessage("Search by name to preview a memorial record.");
    } else {
      setActiveAction("cemeteries");
    }
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const searchTerm = query.trim();

    if (!searchTerm) {
      setMessage(searchMode === "name" ? "Enter a name to preview a search." : "Enter a grave ID to preview a search.");
      inputRef.current?.focus();
      return;
    }

    setMessage(`Demo search prepared for ${searchMode === "name" ? "name" : "grave ID"}: “${searchTerm}”.`);
  }

  function handleAction(action: "cemeteries" | "services") {
    setActiveAction(action);
    setMessage(action === "cemeteries" ? "Cemetery exploration selected." : "Discover Services selected.");
  }

  return (
    <main className="graveyard-page" data-theme={theme} id="home">
      <header className="site-header">
        <div className="site-mark" aria-hidden="true">
          <Flower2 />
        </div>

        <nav className="site-nav" aria-label="Main navigation">
          <Button
            type="button"
            variant="ghost"
            className="nav-link"
            data-active={activeNav === "home"}
            onClick={() => handleNavigation("home")}
          >
            Home
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="nav-link"
            data-active={activeNav === "explorer"}
            onClick={() => handleNavigation("explorer")}
          >
            Grave Explorer
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="nav-link"
            data-active={activeNav === "services"}
            onClick={() => handleNavigation("services")}
          >
            Funeral Services
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="nav-link"
            data-active={activeNav === "memorials"}
            onClick={() => handleNavigation("memorials")}
          >
            Memorials
          </Button>
        </nav>

        <div className="theme-switch" data-theme={theme} role="group" aria-label="Choose a theme">
          <span className="theme-indicator" aria-hidden="true" />
          <Button
            type="button"
            variant="ghost"
            className="theme-option"
            aria-pressed={theme === "female"}
            onClick={() => setTheme("female")}
          >
            female
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="theme-option"
            aria-pressed={theme === "male"}
            onClick={() => setTheme("male")}
          >
            male
          </Button>
        </div>
      </header>

      <section className="hero-area" aria-labelledby="hero-title">
        <div className="light-scene" aria-hidden="true">
          <div className="scene-chibi scene-chibi--left">
            <img src={rabbitAsset.url} alt="" />
          </div>
          <div className="scene-chibi scene-chibi--right">
            <img src={catAsset.url} alt="" />
          </div>
        </div>

        <div className="gothic-scene" aria-hidden="true">
          <div className="scene-bat scene-bat--left">
            <img src={batAsset.url} alt="" />
          </div>
          <div className="scene-bat scene-bat--center">
            <img src={batAsset.url} alt="" />
          </div>
          <div className="scene-bat scene-bat--right">
            <img src={batAsset.url} alt="" />
          </div>
        </div>

        <div className="hero-content">
          <h1 id="hero-title">
            <span>Find a resting place,</span>
            <span>keep a memory alive.</span>
          </h1>
          <p className="hero-description">
            Explore cemetery locations, find grave records and arrange services with care.
          </p>

          <form className="search-widget" onSubmit={handleSearch}>
            <div className="search-mode-switch" data-mode={searchMode} role="group" aria-label="Search by">
              <span className="search-mode-indicator" aria-hidden="true" />
              <Button
                type="button"
                variant="ghost"
                className="search-mode-option"
                aria-pressed={searchMode === "name"}
                onClick={() => setSearchMode("name")}
              >
                Deceased name
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="search-mode-option"
                aria-pressed={searchMode === "id"}
                onClick={() => setSearchMode("id")}
              >
                Grave ID
              </Button>
            </div>

            <div className="search-field-row">
              <label className="visually-hidden" htmlFor="graveyard-search">
                {searchMode === "name" ? "Name of the deceased" : "Grave ID"}
              </label>
              <input
                id="graveyard-search"
                ref={inputRef}
                type="search"
                autoComplete="off"
                placeholder={
                  searchMode === "name"
                    ? "Enter the name of the deceased..."
                    : "Enter grave ID..."
                }
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              <Button type="submit" variant="ghost" className="search-submit">
                <Search aria-hidden="true" />
                <span>Search</span>
              </Button>
            </div>
          </form>

          <div className="action-switch" data-action={activeAction} role="group" aria-label="Explore more">
            <span className="action-indicator" aria-hidden="true" />
            <Button
              type="button"
              variant="ghost"
              className="action-option"
              aria-pressed={activeAction === "cemeteries"}
              onClick={() => handleAction("cemeteries")}
            >
              Explore Cemeteries
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="action-option"
              aria-pressed={activeAction === "services"}
              onClick={() => handleAction("services")}
            >
              Discover Services
            </Button>
          </div>

          <p className="hero-feedback" data-visible={message.length > 0} role="status" aria-live="polite">
            {message}
          </p>
        </div>
      </section>

      <footer className="site-footer" aria-label="Additional information">
        <span>Privacy is personal</span>
        <span aria-hidden="true" className="footer-separator">·</span>
        <span>© 2026</span>
        <span aria-hidden="true" className="footer-separator">·</span>
        <span>A quiet place for memory</span>
      </footer>
    </main>
  );
}