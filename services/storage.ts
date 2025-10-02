import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'CONTACTS';

export const getContacts = async () => {
    try {
        const data = await AsyncStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch (e) {
        console.error('Error reading contacts:', e);
        return [];
    }
};

export const saveContacts = async (contacts: any[]) => {
    try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
    } catch (e) {
        console.error('Error saving contacts:', e);
    }
};
