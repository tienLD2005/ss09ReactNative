import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

interface Props {
    title: string;
    onPress: () => void;
    backgroundColor?: string;
    borderColor?: string;
}

export default function CustomButton({
    title,
    onPress,
    backgroundColor = "#007bff",
    borderColor
}: Props) {
    return (
        <TouchableOpacity
            style={[
                styles.button,
                { backgroundColor, borderColor: borderColor || backgroundColor }
            ]}
            onPress={onPress}
        >
            <Text style={styles.text}>{title}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        borderWidth: 1,
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
        alignItems: "center",
        marginVertical: 5,
    },
    text: {
        fontSize: 16,
        fontWeight: "500",
        color: "white",
    },
});
