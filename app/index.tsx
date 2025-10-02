import Form from "@/components/Form";
import Header from "@/components/Header";
import ListPhoneBook from "@/components/ListPhoneBook";
import { getContacts, saveContacts } from "@/services/storage";
import React, { useEffect, useState } from "react";
import { Alert, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function PhoneBook() {
    const [contacts, setContacts] = useState<any[]>([]);
    const [visibleForm, setVisibleForm] = useState(false);
    const [selectedContact, setSelectedContact] = useState<any>(null);

    // Load dữ liệu khi mở app
    useEffect(() => {
        (async () => {
            const stored = await getContacts();
            setContacts(stored);
        })();
    }, []);

    // Lưu hoặc cập nhật liên hệ
    const handleSave = async (contact: any) => {
        let updated;
        if (selectedContact) {
            // Sửa
            updated = contacts.map((c) => (c.id === selectedContact.id ? contact : c));
        } else {
            // Thêm mới
            updated = [...contacts, { ...contact, id: Date.now().toString() }];
        }
        setContacts(updated);
        await saveContacts(updated);
        setVisibleForm(false);
        setSelectedContact(null);
    };

    // Xóa liên hệ
    const handleDelete = async (contact: any) => {
        Alert.alert("Xác nhận Xóa", `Bạn có chắc muốn xóa "${contact.name}"?`, [
            { text: "Hủy" },
            {
                text: "Xóa",
                style: "destructive",
                onPress: async () => {
                    const updated = contacts.filter((c) => c.id !== contact.id);
                    setContacts(updated);
                    await saveContacts(updated);
                    setVisibleForm(false);
                    setSelectedContact(null);
                },
            },
        ]);
    };

    return (
        <SafeAreaView style={styles.container}>
            <Header onAdd={() => { setSelectedContact(null); setVisibleForm(true); }} />
            <ListPhoneBook
                contacts={contacts}
                onEdit={(c: any) => { setSelectedContact(c); setVisibleForm(true); }}
            />

            {visibleForm && (
                <Form
                    contact={selectedContact}
                    onSave={handleSave}
                    onClose={() => { setVisibleForm(false); setSelectedContact(null); }}
                    onDelete={handleDelete}
                />
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        position: "relative",
        flex: 1,
        backgroundColor: "#f5f5f5",
    },
});
