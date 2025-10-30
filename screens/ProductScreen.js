import React, { useEffect, useState, useCallback, useMemo, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Platform,
  ActivityIndicator,
} from "react-native";
import {SafeAreaView,} from 'react-native-safe-area-context';
import ProductCard from "../components/ProductCard";
import ConfirmDelete from "../components/ConfirmDelete";
import { productServiceMock } from "../api/Server";

export default function ProductScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const flatListRef = useRef(null);

  // --- Load dữ liệu từ API ---
  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await productServiceMock.list();
      setProducts(data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", loadProducts);
    return unsubscribe;
  }, [navigation, loadProducts]);

  // --- Xử lý xóa ---
  const handleDeletePress = useCallback((item) => {
    setSelectedProduct(item);
    setShowDelete(true);
  }, []);

  const handleConfirmDelete = useCallback(
    async (id) => {
      setLoading(true);
      try {
        await productServiceMock.remove(id);
        setShowDelete(false);
        setSelectedProduct(null);
        await loadProducts();
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    },
    [loadProducts]
  );

  const handleCancelDelete = useCallback(() => {
    setShowDelete(false);
    setSelectedProduct(null);
  }, []);

  // --- useMemo: sắp xếp danh sách sản phẩm theo tên A → Z ---
  const sortedProducts = useMemo(() => {
    return [...products].sort((a, b) =>
      a.name.localeCompare(b.name, "vi", { sensitivity: "base" })
    );
  }, [products]);

  // --- Hiển thị từng item ---
  const renderItem = useCallback(
    ({ item }) => (
      <ProductCard
        item={item}
        onEdit={() => {
          setLoading(true);
          navigation.navigate("EditProduct", {
            item,
            onGoBack: loadProducts,
          });
          setLoading(false);
        }}
        onDelete={handleDeletePress}
      />
    ),
    [handleDeletePress, navigation, loadProducts]
  );

  const flatListStyle = useMemo(
    () => (Platform.OS === "web" ? styles.webScroll : styles.flatList),
    []
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* --- Nút thêm sản phẩm --- */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => {
          setLoading(true);
          navigation.navigate("AddProduct", { onGoBack: loadProducts });
          setLoading(false);
        }}
      >
        <Text style={styles.addText}>+ Thêm sản phẩm</Text>
      </TouchableOpacity>

      {/* --- Hiển thị loading --- */}
      {loading && (
        <View style={styles.loading}>
          <ActivityIndicator size="small" color="blue" />
          <Text style={styles.loadingText}>Đang tải dữ liệu...</Text>
        </View>
      )}

      {/* --- Danh sách sản phẩm đã sắp xếp --- */}
      <FlatList
        ref={flatListRef}
        data={sortedProducts} 
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={true}
        style={flatListStyle}
        ListEmptyComponent={
          !loading && <Text style={styles.emptyText}>Chưa có sản phẩm nào</Text>
        }
      />

      {/* --- Hộp thoại xác nhận xóa --- */}
      {showDelete && selectedProduct && (
        <ConfirmDelete
          product={selectedProduct}
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
        />
      )}
    </SafeAreaView>
  );
}

// --- Styles ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5", padding: 16 },

  loading: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.2)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  loadingText: { color: "black", marginLeft: 8, fontWeight: "bold" },

  addButton: {
    backgroundColor: "#2e7d32",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  addText: { color: "#fff", textAlign: "center", fontWeight: "bold" },

  flatList: { flex: 1 },
  webScroll: { flex: 1, maxHeight: "80vh", overflowY: "scroll" },
  listContent: { paddingBottom: 40 },
  emptyText: { textAlign: "center", marginTop: 20, color: "#777" },
});
