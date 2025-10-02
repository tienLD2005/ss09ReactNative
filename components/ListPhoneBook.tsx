import PhoneBookItem from "@/components/PhoneBookItem";
import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

export default function ListPhoneBook({ contacts, onEdit }: any) {
    return (
        <View style={styles.list}>
            {contacts.length === 0 ? (
                <Text style={{ textAlign: "center", color: "#555" }}>
                    Danh bạ của bạn trống.
                </Text>
            ) : (
                <FlatList
                    data={contacts}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <PhoneBookItem contact={item} onPress={() => onEdit(item)} />
                    )}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    list: {
        padding: 16,
    },
});
