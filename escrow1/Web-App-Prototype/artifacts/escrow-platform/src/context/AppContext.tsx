import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Role = 'seller' | 'buyer' | 'bank' | 'auditor' | null;

export interface OnboardedParty {
  role: 'buyer' | 'bank' | 'auditor';
  name: string;
  email: string;
  wallet: string;
  onboardedAt: string;
}

interface AppContextType {
  selectedRole: Role;
  setSelectedRole: (role: Role) => void;
  selectedContractId: string | null;
  setSelectedContractId: (id: string | null) => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (auth: boolean) => void;
  onboardedParties: OnboardedParty[];
  setOnboardedParties: (parties: OnboardedParty[]) => void;
  contractDeployed: boolean;
  setContractDeployed: (v: boolean) => void;
  escrowFunded: boolean;
  setEscrowFunded: (v: boolean) => void;
  inspectionApproved: boolean;
  setInspectionApproved: (v: boolean) => void;
  isDark: boolean;
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [selectedRole, setSelectedRole] = useState<Role>(null);
  const [selectedContractId, setSelectedContractId] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [onboardedParties, setOnboardedParties] = useState<OnboardedParty[]>([]);
  const [contractDeployed, setContractDeployed] = useState(false);
  const [escrowFunded, setEscrowFunded] = useState(false);
  const [inspectionApproved, setInspectionApproved] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const toggleTheme = () => setIsDark(prev => !prev);

  return (
    <AppContext.Provider value={{
      selectedRole, setSelectedRole,
      selectedContractId, setSelectedContractId,
      isAuthenticated, setIsAuthenticated,
      onboardedParties, setOnboardedParties,
      contractDeployed, setContractDeployed,
      escrowFunded, setEscrowFunded,
      inspectionApproved, setInspectionApproved,
      isDark, toggleTheme,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) throw new Error('useAppContext must be used within an AppProvider');
  return context;
}
