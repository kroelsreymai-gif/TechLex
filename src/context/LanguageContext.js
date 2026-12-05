
import React, {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useState,
} from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
    translations,
    defaultLanguage,
} from '../languages/translations';

const LanguageContext = createContext(null);

const LANGUAGE_KEY = 'techlex-language';

export function LanguageProvider({ children }) {
    const [language, setLanguage] = useState(defaultLanguage);
    const [isLanguageReady, setIsLanguageReady] = useState(false);

    // Load saved language when the app starts
    useEffect(() => {
        const loadLanguage = async () => {
            try {
                const savedLanguage = await AsyncStorage.getItem(LANGUAGE_KEY);

                if (
                    savedLanguage &&
                    Object.prototype.hasOwnProperty.call(
                        translations,
                        savedLanguage
                    )
                ) {
                    setLanguage(savedLanguage);
                }
            } catch (error) {
                console.warn('Failed to load language:', error);
            } finally {
                setIsLanguageReady(true);
            }
        };

        loadLanguage();
    }, []);

    // Change and save language
    const changeLanguage = async (newLanguage) => {
        if (
            !Object.prototype.hasOwnProperty.call(
                translations,
                newLanguage
            )
        ) {
            return false;
        }

        try {
            await AsyncStorage.setItem(LANGUAGE_KEY, newLanguage);
            setLanguage(newLanguage);
            return true;
        } catch (error) {
            console.warn('Failed to save language:', error);
            return false;
        }
    };

    // Current language translations
    const t = translations[language] || translations[defaultLanguage];

    const value = useMemo(() => ({
        language,
        changeLanguage,
        t,
        isLanguageReady,
        availableLanguages: [
            { code: 'km', name: 'ខ្មែរ', flag: '🇰🇭' },
            { code: 'en', name: 'English', flag: '🇬🇧' },
            { code: 'fr', name: 'Français', flag: '🇫🇷' },
        ],
    }), [language, t, isLanguageReady]);

    if (!isLanguageReady) {
        return null;
    }

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
}

// Custom hook
export function useLanguage() {
    const context = useContext(LanguageContext);

    if (!context) {
        throw new Error(
            'useLanguage must be used inside LanguageProvider'
        );
    }

    return context;
}
