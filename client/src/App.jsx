import React, { useCallback, useEffect, useState } from 'react';
import { fetchWaitTime } from './api/waitTimeApi';
import LoadingState from './components/LoadingState';
import ErrorState from './components/ErrorState';
import WaitTimeCard from './components/WaitTimeCard';
import './styles/App.css';

// Simple state machine for the single screen this app has.
const STATUS = {
  LOADING: 'loading',
  SUCCESS: 'success',
  ERROR: 'error',
};

function App() {
  const [status, setStatus] = useState(STATUS.LOADING);
  const [data, setData] = useState(null);

  const loadWaitTime = useCallback(async () => {
    setStatus(STATUS.LOADING);
    try {
      const result = await fetchWaitTime();
      setData(result);
      setStatus(STATUS.SUCCESS);
    } catch (error) {
      setStatus(STATUS.ERROR);
    }
  }, []);

  useEffect(() => {
    loadWaitTime();
  }, [loadWaitTime]);

    return (
    <main className="app-container">
      <div className="app-content">
        <h1 className="app-title">Clinic Wait Time</h1>

        {status === STATUS.LOADING && <LoadingState />}

        {status === STATUS.ERROR && <ErrorState onRetry={loadWaitTime} />}

        {status === STATUS.SUCCESS && data && (
          <WaitTimeCard
            clinicName={data.clinicName}
            clinicStatus={data.clinicStatus}
            waitMinutes={data.waitMinutes}
          />
        )}
      </div>
    </main>
  );
}

export default App;
