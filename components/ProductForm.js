import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
} from "react-native";
import { Picker } from "@react-native-picker/picker";

export default function ProductForm({
  initial = {},
  onSubmit,
  title = "THÊM THỰC PHẨM MỚI",
  buttonText = "THÊM THỰC PHẨM",
}) {
  const [name, setName] = useState(initial.name || "");
  const [price, setPrice] = useState(String(initial.price || ""));
  const [dvi, setDvi] = useState(String(initial.dvi || ""));
  const [dmuc, setDmuc] = useState(String(initial.dmuc || ""));


  const handleSubmit = () => {
    if (!name || !price || !dvi || !dmuc) {
      Alert.alert("Thiếu dữ liệu", "Vui lòng nhập đủ thông tin sản phẩm!");
      return;
    }
    const data = {
      name,
      price: Number(price),
      dvi,
      dmuc,
    };
    onSubmit(data);
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.line} />

      {/* Tên sản phẩm */}
      <Text style={styles.label}>Tên sản phẩm</Text>
      <TextInput
        placeholder="Tên"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      {/* Giá */}
      <Text style={styles.label}>Giá (VND)</Text>
      <TextInput
        placeholder="Giá"
        style={styles.input}
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />

      {/* Don vi */}
      <Text style={styles.label}>Đơn vị</Text>
      <TextInput
        placeholder="Đơn vị"
        style={styles.input}
        value={dvi}
        onChangeText={setDvi}
      />

      {/* Don vi */}
      <Text style={styles.label}>Danh mục</Text>
      <TextInput
        placeholder="Danh mục"
        style={styles.input}
        value={dmuc}
        onChangeText={setDmuc}
      />

      {/* Nút lưu */}
      <TouchableOpacity style={styles.btnAdd} onPress={handleSubmit}>
        <Text style={styles.btnText}>{buttonText}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 3,
    marginBottom: 16,
  },
  title: { fontSize: 20, fontWeight: "bold", color: "#222" },
  line: { height: 2, backgroundColor: "#3f51b5", marginVertical: 12 },
  label: { marginTop: 12, fontWeight: "600", color: "#333" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: Platform.OS === "web" ? 10 : 8,
    borderRadius: 8,
    marginTop: 6,
  },
  sizeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  sizeBtn: {
    flex: 1,
    marginHorizontal: 3,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: "center",
  },
  sizeText: { color: "#333" },
  btnAdd: {
    backgroundColor: "#2e7d32",
    marginTop: 24,
    paddingVertical: 14,
    borderRadius: 8,
  },
  btnText: { color: "#fff", fontWeight: "bold", textAlign: "center" },
});
