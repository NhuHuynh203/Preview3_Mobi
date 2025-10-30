import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import ProductScreen from "./screens/ProductScreen";
import AddScreen from "./screens/AddScreen";
import EditScreen from "./screens/EditScreen";

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="ProductListScreen">
        {/* Màn hình danh sách MockAPI */}
        <Stack.Screen
          name="ProductListScreen"
          component={ProductScreen}
          options={{ title: "Food Manager App" }}
        />

        {/* Thêm sản phẩm */}
        <Stack.Screen
          name="AddProduct"
          component={AddScreen}
          options={{ title: "Thêm sản phẩm" }}
        />

        {/* Chỉnh sửa sản phẩm */}
        <Stack.Screen
          name="EditProduct"
          component={EditScreen}
          options={{ title: "Chỉnh sửa sản phẩm" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
