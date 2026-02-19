
// Not used anymore as we are purely frontend simulation
import { createContext } from 'react';

const ReportContext = createContext();

export const ReportProvider = ({ children }) => {
    // This could have been used to centralize report fetching logic
    // But for this frontend refactor, we are doing it per page or reusing simpler logic
    return (
        <ReportContext.Provider value={{}}>
            {children}
        </ReportContext.Provider>
    );
};

export default ReportContext;
