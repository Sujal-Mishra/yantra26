import { createContext, Dispatch, ReactNode, SetStateAction, useContext, useState } from "react"

type ActiveSectionContextType = {
    activeSection: number,
    setActiveSection: Dispatch<SetStateAction<number>>
}

const ActiveSectionContext = createContext<ActiveSectionContextType | undefined>(undefined);

export function ActiveSectionContextProvider({ children }: { children: ReactNode }) {
    const [activeSection, setActiveSection] = useState(1);

    return (
        <ActiveSectionContext.Provider value={{ activeSection, setActiveSection }}>
            {children}
        </ActiveSectionContext.Provider>
    );
}

export function useActiveSection() {
    const context = useContext(ActiveSectionContext);
    if (!context) {
        throw new Error('useActiveSection should be used within a ActiveSectionContextProvider')
    }
    return context;
}
