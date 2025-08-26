import { useMemo, useState } from "react";
import "./App.css";

function App() {
  const [selector, setSelector] = useState("");
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const isExtension = useMemo(
    () => typeof chrome !== "undefined" && !!chrome.tabs && !!chrome.scripting,
    []
  );

  const handleExtract = async () => {
    setError("");
    if (!selector.trim()) {
      setError("Please enter a valid CSS selector.");
      return;
    }
    if (!isExtension) {
      setError("This action requires the Chrome extension context.");
      return;
    }
    try {
      setIsLoading(true);
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      chrome.scripting.executeScript(
        {
          target: { tabId: tab.id },
          func: scrapeElements,
          args: [selector],
        },
        (results) => {
          const result = results && results[0] ? results[0].result : [];
          setData(Array.isArray(result) ? result : []);
          setIsLoading(false);
        }
      );
    } catch (err) {
      console.error(err);
      setError("Extraction failed. Check the selector or page permissions.");
      setIsLoading(false);
    }
  };

  const scrapeElements = (cssSelector) => {
    try {
      return [...document.querySelectorAll(cssSelector)].map(
        (el) => el.innerText?.trim() ?? ""
      );
    } catch {
      return [];
    }
  };

  const exportCSV = () => {
    if (!data.length) return;
    const csvContent =
      "data:text/csv;charset=utf-8," +
      data
        .map((row) => `"${String(row).replaceAll('"', '""')}"`)
        .join("\n");
    const a = document.createElement("a");
    a.href = encodeURI(csvContent);
    a.download = "scraped_data.csv";
    a.click();
  };

  const fetchAdvice = async () => {
    try {
      const res = await fetch("https://api.adviceslip.com/advice");
      const data = await res.json();
      alert("💡 Advice: " + data.slip.advice);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch advice 😢");
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="logo">⚡</div>
        <div>
          <h2 className="title">Data Scraper</h2>
          <p className="subtitle">Extract text from any page using CSS selectors</p>
        </div>
      </header>

      {!isExtension && (
        <div className="banner warning">Running in dev preview. Actions require the extension.</div>
      )}

      <div className="input-group">
        <label htmlFor="selector" className="label">CSS Selector</label>
        <input
          id="selector"
          type="text"
          placeholder="e.g. p, h1, .class, #id"
          value={selector}
          onChange={(e) => setSelector(e.target.value)}
        />
        {error && <div className="error-text">{error}</div>}
      </div>

      <div className="btn-row">
        <button className="btn primary" onClick={handleExtract} disabled={isLoading}>
          {isLoading ? "Extracting…" : "Extract"}
        </button>
        <button className="btn secondary" onClick={exportCSV} disabled={!data.length}>
          Export CSV
        </button>
        <button className="btn ghost" onClick={fetchAdvice}>
          💡 Get Random Advice
        </button>
      </div>

      <div className="results">
        <div className="results-header">
          <h3>Extracted Data</h3>
          <span className="badge">{data.length}</span>
        </div>
        {data.length === 0 ? (
          <div className="empty-state">
            <div className="empty-emoji">🔎</div>
            <div>
              No results yet. Try a selector like <code>p</code> or <code>h1</code>.
            </div>
          </div>
        ) : (
          <ul>
            {data.map((item, i) => (
              <li key={i}>
                <span className="index">{i + 1}.</span>
                <span className="text">{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
