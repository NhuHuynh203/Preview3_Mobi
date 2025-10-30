import React, { useState, useCallback, useMemo } from "react";
import {
  FlatList,
  StyleSheet,
  Platform,
  ActivityIndicator,
  View,
  Text,
} from "react-native";
import {SafeAreaView,} from 'react-native-safe-area-context';
import ProductForm from "../components/ProductForm";
import { productServiceMock } from "../api/Server";

export default function EditScreen({ navigation, route }) {
  const { item } = route.params;
  const [loading, setLoading] = useState(false);

  const handleSave = useCallback(
    async (data) => {
      setLoading(true);
      try {
        await productServiceMock.update(item.id, data);
        navigation.goBack(); // quay lại sau khi lưu
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    },
    [item.id, navigation]
  );

  const flatListStyle = useMemo(
    () => (Platform.OS === "web" ? styles.webScroll : styles.flatList),
    []
  );

  return (
    <SafeAreaView style={styles.container}>
      {loading && (
        <View style={styles.loading}>
          <ActivityIndicator size="small" color="#fff" />
          <Text style={styles.loadingText}>Đang cập nhật...</Text>
        </View>
      )}

      <FlatList
        data={[{ id: "form" }]}
        keyExtractor={(item) => item.id}
        renderItem={() => (
          <ProductForm
            initial={item}
            onSubmit={handleSave}
            title="CHỈNH SỬA THỰC PHẨM"
            buttonText="LƯU"
          />
        )}
        showsVerticalScrollIndicator={true}
        contentContainerStyle={styles.listContent}
        ListFooterComponent={<></>}
        style={flatListStyle}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  listContent: { padding: 16, paddingBottom: 150 },
  flatList: { flex: 1 },
  webScroll: { flex: 1, maxHeight: "90vh", overflowY: "scroll" },
  loading: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2e7d32",
    padding: 8,
    borderRadius: 8,
    marginBottom: 10,
  },
  loadingText: { color: "#fff", marginLeft: 8, fontWeight: "bold" },
});
