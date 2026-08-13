import Home from "./pages/Home";

// Router is intentionally minimal for this homepage-only phase.
// When inner pages (project detail, product detail, journal post, etc.)
// are built, wrap this in <BrowserRouter><Routes>... using react-router-dom,
// which is already installed.
export default function App() {
  return <Home />;
}
