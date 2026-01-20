import React, { useState, useCallback } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';

import { VulnerabilityForm } from './components/VulnerabilityForm';
import { LoadingSpinner } from './components/LoadingSpinner';
import { VulnerabilityReport } from './components/VulnerabilityReport';
import { Header } from './components/Header';
import { fetchVulnerabilities } from './services/geminiService';

import type { AuditReport } from './types';

const App: React.FC = () => {
  const navigate = useNavigate();

  const [report, setReport] = useState<AuditReport | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleRunAudit = useCallback(
    async (details: { packageName: string; version?: string } | { file: File }) => {
      navigate('/loading');
      setError(null);

      try {
        let result: AuditReport;

        if ('file' in details) {
          const fileContent = await details.file.text();

          try {
            JSON.parse(fileContent);
          } catch {
            throw new Error('Invalid package.json file. Please upload a valid JSON.');
          }

          result = await fetchVulnerabilities({ fileContent });
        } else {
          result = await fetchVulnerabilities({
            packageName: details.packageName,
            version: details.version,
          });
        }

        setReport(result);
        navigate('/report');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error occurred');
        navigate('/error');
      }
    },
    [navigate]
  );

  const handleRunAnotherAudit = useCallback(() => {
    setReport(null);
    setError(null);
    navigate('/');
  }, [navigate]);

  return (
    <div className="min-h-screen bg-light text-secondary font-sans flex flex-col">
      <Header onRunAnother={report || error ? handleRunAnotherAudit : undefined} />

      <main className="flex-grow flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-4xl">
          <Routes>
            <Route
              path="/"
              element={<VulnerabilityForm onRunAudit={handleRunAudit} />}
            />

            <Route path="/loading" element={<LoadingSpinner />} />

            <Route
              path="/report"
              element={
                report ? (
                  <VulnerabilityReport
                    report={report}
                    onRunAnother={handleRunAnotherAudit}
                  />
                ) : (
                  <LoadingSpinner />
                )
              }
            />

            <Route
              path="/error"
              element={
                <div className="text-center p-8 bg-white rounded-lg shadow-md">
                  <h2 className="text-2xl font-bold text-accent-red-dark mb-4">
                    Scan Failed
                  </h2>
                  <p className="text-gray-600 mb-6">{error}</p>
                  <button
                    onClick={handleRunAnotherAudit}
                    className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-hover transition-colors"
                  >
                    Try Again
                  </button>
                </div>
              }
            />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default App;
