import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function PhoneBookItem({ contact, onPress }: any) {
    return (
        <TouchableOpacity onPress={onPress}>
            <View style={styles.item}>
                <Text style={styles.name}>{contact.name}</Text>
                <Text style={styles.phone}>{contact.phone}</Text>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    item: {
        borderWidth: 1,
        borderColor: "#dadada",
        padding: 10,
        backgroundColor: "#fff",
        borderRadius: 8,
        marginBottom: 8,
    },
    name: { fontWeight: "600", fontSize: 16 },
    phone: { color: "#555" },
});
