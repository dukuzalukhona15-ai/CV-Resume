import { useState, useEffect } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void, () => void] {
  // Get from local storage then parse stored json or return initialValue
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Return a wrapped version of useState's setter function that persists the new value to localStorage
  const setValue = (value: T) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  // Function to clear the stored value
  const clearValue = () => {
    try {
      window.localStorage.removeItem(key);
      setStoredValue(initialValue);
    } catch (error) {
      console.error(`Error clearing localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue, clearValue];
}

export function useResumeStorage() {
  const defaultData = {
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      website: '',
      linkedin: '',
      summary: ''
    },
    experience: [],
    education: [],
    skills: [],
    projects: [],
    template: 'minimal' as const
  };

  const [persistedData, setPersisted, clearPersistedData] = useLocalStorage('resume-data', defaultData);
  const [localStorageEnabled, setLocalStorageEnabled] = useLocalStorage('local-storage-enabled', true);
  
  // Use local state for session-only data when localStorage is disabled
  const [sessionData, setSessionData] = useState(defaultData);
  
  // Determine which data source to use
  const resumeData = localStorageEnabled ? persistedData : sessionData;
  
  // Custom setter that respects localStorage preference
  const setResumeData = (data: typeof defaultData) => {
    if (localStorageEnabled) {
      setPersisted(data);
    } else {
      setSessionData(data);
    }
  };
  
  const clearResumeData = () => {
    if (localStorageEnabled) {
      clearPersistedData();
    } else {
      setSessionData(defaultData);
    }
  };

  // When localStorage is enabled, sync session data with persisted data
  useEffect(() => {
    if (localStorageEnabled && JSON.stringify(sessionData) !== JSON.stringify(defaultData)) {
      setPersisted(sessionData);
    }
  }, [localStorageEnabled]);

  return {
    resumeData,
    setResumeData,
    clearResumeData,
    localStorageEnabled,
    setLocalStorageEnabled
  };
}