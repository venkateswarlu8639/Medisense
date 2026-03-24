import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, translations } from './i18n';

interface HealthProfile {
  name: string;
  email: string;
  age: string;
  gender: string;
  bp: string;
  diabetes: string;
  allergies: string;
  history: string;
}

interface Medicine {
  id: string;
  name: string;
  time: string;
  taken: boolean;
}

interface User {
  name: string;
  email: string;
  photo?: string;
}

interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
}

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: any;
  profile: HealthProfile;
  updateProfile: (p: Partial<HealthProfile>) => void;
  medicines: Medicine[];
  addMedicine: (m: Omit<Medicine, 'id' | 'taken'>) => void;
  toggleMedicine: (id: string) => void;
  emergencyContacts: EmergencyContact[];
  addEmergencyContact: (c: Omit<EmergencyContact, 'id'>) => void;
  removeEmergencyContact: (id: string) => void;
  user: User | null;
  login: (email: string, name: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('medisense_lang');
    return (saved as Language) || 'en';
  });
  
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('medisense_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [profile, setProfile] = useState<HealthProfile>(() => {
    const saved = localStorage.getItem('medisense_profile');
    return saved ? JSON.parse(saved) : {
      name: 'John Doe',
      email: 'john@example.com',
      age: '25',
      gender: 'Male',
      bp: '120/80',
      diabetes: 'No',
      allergies: 'None',
      history: 'None',
    };
  });

  const [medicines, setMedicines] = useState<Medicine[]>(() => {
    const saved = localStorage.getItem('medisense_medicines');
    return saved ? JSON.parse(saved) : [];
  });

  const [emergencyContacts, setEmergencyContacts] = useState<EmergencyContact[]>(() => {
    const saved = localStorage.getItem('medisense_emergency_contacts');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('medisense_lang', language);
  }, [language]);

  useEffect(() => {
    if (user) localStorage.setItem('medisense_user', JSON.stringify(user));
    else localStorage.removeItem('medisense_user');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('medisense_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('medisense_medicines', JSON.stringify(medicines));
  }, [medicines]);

  useEffect(() => {
    localStorage.setItem('medisense_emergency_contacts', JSON.stringify(emergencyContacts));
  }, [emergencyContacts]);

  const t = translations[language];

  const updateProfile = (p: Partial<HealthProfile>) => {
    setProfile(prev => ({ ...prev, ...p }));
  };

  const addMedicine = (m: Omit<Medicine, 'id' | 'taken'>) => {
    setMedicines(prev => [...prev, { ...m, id: Math.random().toString(36).substr(2, 9), taken: false }]);
  };

  const toggleMedicine = (id: string) => {
    setMedicines(prev => prev.map(m => m.id === id ? { ...m, taken: !m.taken } : m));
  };

  const addEmergencyContact = (c: Omit<EmergencyContact, 'id'>) => {
    setEmergencyContacts(prev => [...prev, { ...c, id: Math.random().toString(36).substr(2, 9) }]);
  };

  const removeEmergencyContact = (id: string) => {
    setEmergencyContacts(prev => prev.filter(c => c.id !== id));
  };

  const login = (email: string, name: string) => {
    setUser({ email, name });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('medisense_user');
  };

  return (
    <AppContext.Provider value={{
      language,
      setLanguage,
      t,
      profile,
      updateProfile,
      medicines,
      addMedicine,
      toggleMedicine,
      emergencyContacts,
      addEmergencyContact,
      removeEmergencyContact,
      user,
      login,
      logout,
      isAuthenticated: !!user
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
