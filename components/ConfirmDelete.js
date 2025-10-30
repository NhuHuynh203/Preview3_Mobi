import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Platform } from "react-native";

export default function ConfirmDelete({ product, onConfirm, onCancel }) {
  if (!product) return null; 

  return (
    <View style={styles.overlay}>
      <View style={styles.container}>
        <Text style={styles.title}>Xác nhận xoá</Text>
        <Text style={styles.message}>Bạn có chắc muốn xoá thực phẩm:</Text>
        <Text style={styles.name}>{product.name}</Text>

        <View style={styles.row}>
          <TouchableOpacity style={[styles.btn, styles.cancel]} onPress={onCancel}>
            <Text style={styles.text}>Huỷ</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btn, styles.delete]} onPress={() => onConfirm(product.id)}>
            <Text style={styles.text}>Xoá</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {position: "absolute",top: 0, left: 0, right: 0, bottom: 0,backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",alignItems: "center",zIndex: 1000,},
  container: {width: "80%",backgroundColor: "#fff",padding: 20,borderRadius: 10,elevation: 10,},
  title: {fontSize: 20,fontWeight: "bold",textAlign: "center",marginBottom: 10,},
  message: {fontSize: 14,textAlign: "center",color: "#333",},
  name: {textAlign: "center",color: "#e74c3c",fontWeight: "600",marginVertical: 10,},
  row: {flexDirection: "row",justifyContent: "space-around",marginTop: 15,},
  btn: {paddingVertical: 10,paddingHorizontal: 25,borderRadius: 8,},
  cancel: { backgroundColor: "#95a5a6" },
  delete: { backgroundColor: "#e74c3c" },
  text: { color: "#fff", fontWeight: "bold" },
});
