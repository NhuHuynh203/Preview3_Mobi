import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function ProductCard({ item, onEdit, onDelete }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{item.name}</Text>
      <view style={styles.row}>  
        <Text style={styles.price}>{item.price?.toLocaleString()} VND/{item.dvi}</Text>
        <Text style={styles.dmuc}>{item.dmuc}</Text>
      </view>
      
      <View style={[styles.rowRight, { marginTop: 8 }]}>
        <TouchableOpacity style={styles.btnEdit} onPress={() => onEdit(item)}>
          <Text style={{ color: "#fff", fontWeight:'bold'}}>Sửa</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.btnDelete}
          onPress={() => onDelete(item)}
        >
          <Text style={{ color: "#fff", fontWeight:'bold' }}>Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginVertical: 6,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  rowRight: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  title: { fontSize: 16, marginTop: 4, fontWeight: 'bold' },
  price: { color: "red", fontWeight: "bold", fontSize: 15 },
  dmuc: {color: "#8ccae9", fontWeight: "bold", fontSize: 15, paddingLeft: 10},
  sizeBadge: {
    backgroundColor: "#e0e0e0",
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  sizeText: { fontSize: 12, color: "#333" },
  btnEdit: {
    backgroundColor: "#01c970",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginRight: 6,
  },
  btnDelete: {
    backgroundColor: "#e63946",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
});
