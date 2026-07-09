import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
} from "react-native";
import { COLORS } from "../constants/colors";
import { FORM_MAX_WIDTH } from "../constants/layout";
import InputField from "../components/InputField";
import Button from "../components/Button";
import { useAuth } from "../context/AuthContext";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");

  function validate() {
    const next = {};
    if (!email.trim()) {
      next.email = "Email wajib diisi.";
    } else if (!EMAIL_REGEX.test(email.trim())) {
      next.email = "Format email tidak valid.";
    }
    if (!password) {
      next.password = "Password wajib diisi.";
    } else if (password.length < 6) {
      next.password = "Password minimal 6 karakter.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleLogin() {
    setFormError("");
    if (!validate()) return;
    setLoading(true);
    try {
      await login({ email: email.trim(), password });
      // Navigasi otomatis ditangani oleh RootNavigator berdasarkan state user
    } catch (e) {
      setFormError(e.message || "Gagal login. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: COLORS.background }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.logoWrap}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>KM</Text>
          </View>
          <Text style={styles.appName}>KampusMarket</Text>
          <Text style={styles.tagline}>
            Marketplace jual-beli barang bekas mahasiswa
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.title}>Masuk ke Akun</Text>

          <InputField
            label="Email"
            icon="mail-outline"
            placeholder="nama@email.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            error={errors.email}
          />
          <InputField
            label="Password"
            icon="lock-closed-outline"
            placeholder="Minimal 6 karakter"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            error={errors.password}
          />

          {formError ? <Text style={styles.formError}>{formError}</Text> : null}

          <Button label="Masuk" onPress={handleLogin} loading={loading} />

          <View style={styles.demoBox}>
            <Text style={styles.demoText}>
              Akun demo: dzakysyakieb@kampusmarket.demo (password bebas ≥ 6 karakter)
            </Text>
          </View>

          <View style={styles.registerRow}>
            <Text style={styles.registerText}>Belum punya akun? </Text>
            <Text
              style={styles.registerLink}
              onPress={() => navigation.navigate("Register")}
            >
              Daftar di sini
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 24, justifyContent: "center", width: "100%", maxWidth: FORM_MAX_WIDTH, alignSelf: "center" },
  logoWrap: { alignItems: "center", marginBottom: 32 },
  logoCircle: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  logoText: { color: COLORS.white, fontSize: 22, fontWeight: "800" },
  appName: { fontSize: 22, fontWeight: "800", color: COLORS.text },
  tagline: {
    fontSize: 13,
    color: COLORS.textLight,
    marginTop: 4,
    textAlign: "center",
  },
  form: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 16,
  },
  formError: {
    color: COLORS.danger,
    fontSize: 13,
    marginBottom: 12,
    textAlign: "center",
  },
  demoBox: {
    marginTop: 14,
    backgroundColor: "#EEF2FF",
    borderRadius: 10,
    padding: 10,
  },
  demoText: { fontSize: 11, color: COLORS.primaryDark, textAlign: "center" },
  registerRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 18,
  },
  registerText: { color: COLORS.textLight, fontSize: 13 },
  registerLink: { color: COLORS.primary, fontSize: 13, fontWeight: "700" },
});
