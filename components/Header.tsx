import React from "react";
import { StyleSheet, Text, View } from "react-native";
import CustomButton from "./CustomButton";

export default function Header({ onAdd }: any) {
    return (
        <View style={styles.header}>
            <Text style={styles.title}>Danh bạ</Text>
            <CustomButton title="Thêm" onPress={onAdd} />
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#dadada",
    },
    title: {
        fontSize: 24,
        fontWeight: "600",
    },
});
