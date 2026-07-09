import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { loginRequest } from "../api/products";

const AuthContext = createContext(null);

const REGISTERED_USERS_KEY = "@kampusmarket_users";
const SESSION_KEY = "@kampusmarket_session";

// Akun demo bawaan DummyJSON, biar bisa langsung dicoba tanpa daftar dulu.
// DEMO_USERNAME/DEMO_PASSWORD dipakai untuk autentikasi ke API DummyJSON,
// sedangkan DEMO_EMAIL adalah email yang diketik pengguna di form Login.
const DEMO_USERNAME = "emilys";
const DEMO_PASSWORD = "emilyspass";
const DEMO_EMAIL = "dzakysyakieb@kampusmarket.demo";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isBooting, setIsBooting] = useState(true);

  // Cek sesi tersimpan saat aplikasi pertama kali dibuka
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(SESSION_KEY);
        if (raw) setUser(JSON.parse(raw));
      } catch (e) {
        // abaikan, anggap belum login
      } finally {
        setIsBooting(false);
      }
    })();
  }, []);

  async function getRegisteredUsers() {
    const raw = await AsyncStorage.getItem(REGISTERED_USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  }

  async function register({ nama, email, password }) {
    const users = await getRegisteredUsers();
    const exists = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (exists) {
      throw new Error("Email sudah terdaftar, silakan login.");
    }
    const newUser = { nama, email, password };
    users.push(newUser);
    await AsyncStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(users));
    return newUser;
  }

  async function login({ email, password }) {
    // 1. Coba login lewat akun yang terdaftar lokal (hasil Register)
    const users = await getRegisteredUsers();
    const localUser = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );

    let profile;
    if (localUser) {
      if (localUser.password !== password) {
        throw new Error("Password salah.");
      }
      profile = {
        nama: localUser.nama,
        email: localUser.email,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(
          localUser.nama
        )}&background=4F46E5&color=fff`,
      };
    } else {
      // 2. Kalau tidak ditemukan secara lokal, coba akun demo DummyJSON
      //    (mempermudah dosen/penguji mencoba tanpa daftar akun dulu)
      if (email.toLowerCase() !== DEMO_EMAIL) {
        throw new Error("Akun tidak ditemukan. Silakan daftar terlebih dahulu.");
      }
      const result = await loginRequest(DEMO_USERNAME, DEMO_PASSWORD);
      profile = {
        nama: `${result.firstName} ${result.lastName}`,
        email,
        avatar: result.image,
      };
    }

    setUser(profile);
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(profile));
    return profile;
  }

  async function logout() {
    setUser(null);
    await AsyncStorage.removeItem(SESSION_KEY);
  }

  return (
    <AuthContext.Provider
      value={{ user, isBooting, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus dipakai di dalam AuthProvider");
  return ctx;
}
