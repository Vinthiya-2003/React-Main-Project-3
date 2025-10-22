import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ErrorBoundary from "./ErrorBoundary";
import Home from "./pages/Home";

const ForecastDetail = lazy(() => import("./pages/ForecastDetail"));

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-sm">
          <div className="max-w-3xl mx-auto p-4 flex justify-between items-center">
            <Link to="/" className="font-bold">
              Weather Forecast
            </Link>
            <div className="text-sm text-gray-500">Demo app</div>
          </div>
        </nav>

        <main className="py-6">
          <ErrorBoundary>
            <Suspense fallback={<div className="p-6">Loading...</div>}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/details/:city" element={<ForecastDetail />} />
                <Route
                  path="*"
                  element={
                    <div className="p-6">
                      Not found.{" "}
                      <Link to="/" className="text-blue-600 underline">
                        Go home
                      </Link>
                    </div>
                  }
                />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>
    </Router>
  );
}

export default App;
