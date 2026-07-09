import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { View, ActivityIndicator } from "react-native";
import { COLORS } from "../constants/colors";
import { useAuth } from "../context/AuthContext";
import AuthNavigator from "./AuthNavigator";
import MainTabNavigator from "./MainTabNavigator";

// Pengguna WAJIB login dulu sebelum bisa mengakses menu utama (tab).
// Kalau user null -> tampilkan AuthNavigator (Login/Register).
// Kalau user sudah ada -> tampilkan MainTabNavigator (Home/Keranjang/Profil).
export default function RootNavigator() {
  const { user, isBooting } = useAuth();

  if (isBooting) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: COLORS.background,
        }}
      >
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {user ? <MainTabNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}
