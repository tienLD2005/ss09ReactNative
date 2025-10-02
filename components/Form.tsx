import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import CustomButton from "./CustomButton";

export default function Form({ contact, onSave, onClose, onDelete }: any) {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");

    useEffect(() => {
        if (contact) {
            setName(contact.name);
            setPhone(contact.phone);
            setEmail(contact.email || "");
        } else {
            setName("");
            setPhone("");
            setEmail("");
        }
    }, [contact]);

    return (
        <View style={styles.overlay}>
            <View style={styles.form}>
                <View style={styles.formHeader}>
                    <Text style={styles.formTitle}>
                        {contact ? "Sửa Liên hệ" : "Thêm mới Liên hệ"}
                    </Text>
                    <CustomButton title="Đóng" onPress={onClose} />
                </View>

                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="Tên"
                        value={name}
                        onChangeText={setName}
                        placeholderTextColor={"#999"}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Số điện thoại"
                        value={phone}
                        onChangeText={setPhone}
                        placeholderTextColor={"#999"}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Email (Không bắt buộc)"
                        value={email}
                        onChangeText={setEmail}
                        placeholderTextColor={"#999"}
                    />
                </View>

                <View>
                    <CustomButton title="Lưu" onPress={() => onSave({ id: contact?.id, name, phone, email })} />
                    {contact && (
                        <View style={{ marginTop: 8 }}>
                            <CustomButton title="Xóa liên hệ" borderColor={"red"} backgroundColor={"red"} onPress={() => onDelete(contact)} />
                        </View>
                    )}
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    overlay: {
        position: "absolute",
        backgroundColor: "rgba(0,0,0,0.5)",
        top: 0, left: 0, right: 0, bottom: 0,
        height: "100%",
        alignItems: "center",
    },
    form: {
        marginTop: 20,
        paddingVertical: 20,
        paddingHorizontal: 24,
        width: "80%",
        backgroundColor: "#fff",
        borderRadius: 8,
    },
    formHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottomWidth: 1,
        borderBlockColor: "#dadada",
        paddingBottom: 16,
    },
    formTitle: { fontSize: 18, fontWeight: "600" },
    inputContainer: { marginVertical: 16, gap: 20 },
    input: {
        height: 42,
        borderWidth: 1,
        borderColor: "#dadada",
        paddingHorizontal: 16,
        borderRadius: 8,
    },
});
