import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { COLORS } from "../constants/colors";
import { FORM_MAX_WIDTH } from "../constants/layout";
import InputField from "../components/InputField";
import Button from "../components/Button";
import { useAuth } from "../context/AuthContext";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState(false);

  function validate() {
    const next = {};
    if (!nama.trim()) {
      next.nama = "Nama wajib diisi.";
    } else if (nama.trim().length < 3) {
      next.nama = "Nama minimal 3 karakter.";
    }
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
    if (confirmPassword !== password) {
      next.confirmPassword = "Konfirmasi password tidak cocok.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleRegister() {
    setFormError("");
    if (!validate()) return;
    setLoading(true);
    try {
      await register({ nama: nama.trim(), email: email.trim(), password });
      setSuccess(true);
      setTimeout(() => navigation.navigate("Login"), 1200);
    } catch (e) {
      setFormError(e.message || "Gagal mendaftar. Silakan coba lagi.");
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
        <Text style={styles.title}>Daftar Akun Baru</Text>
        <Text style={styles.subtitle}>
          Lengkapi data di bawah untuk mulai jual-beli di KampusMarket
        </Text>

        <View style={styles.form}>
          <InputField
            label="Nama Lengkap"
            icon="person-outline"
            placeholder="Nama Anda"
            value={nama}
            onChangeText={setNama}
            autoCapitalize="words"
            error={errors.nama}
          />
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
          <InputField
            label="Konfirmasi Password"
            icon="lock-closed-outline"
            placeholder="Ulangi password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
            error={errors.confirmPassword}
          />

          {formError ? <Text style={styles.formError}>{formError}</Text> : null}
          {success ? (
            <Text style={styles.successText}>
              Pendaftaran berhasil! Mengalihkan ke halaman login...
            </Text>
          ) : null}

          <Button label="Daftar" onPress={handleRegister} loading={loading} />

          <View style={styles.loginRow}>
            <Text style={styles.loginText}>Sudah punya akun? </Text>
            <Text
              style={styles.loginLink}
              onPress={() => navigation.navigate("Login")}
            >
              Masuk
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 24, paddingTop: 60, width: "100%", maxWidth: FORM_MAX_WIDTH, alignSelf: "center" },
  title: { fontSize: 22, fontWeight: "800", color: COLORS.text },
  subtitle: { fontSize: 13, color: COLORS.textLight, marginTop: 6, marginBottom: 24 },
  form: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  formError: {
    color: COLORS.danger,
    fontSize: 13,
    marginBottom: 12,
    textAlign: "center",
  },
  successText: {
    color: COLORS.success,
    fontSize: 13,
    marginBottom: 12,
    textAlign: "center",
    fontWeight: "600",
  },
  loginRow: { flexDirection: "row", justifyContent: "center", marginTop: 18 },
  loginText: { color: COLORS.textLight, fontSize: 13 },
  loginLink: { color: COLORS.primary, fontSize: 13, fontWeight: "700" },
});
