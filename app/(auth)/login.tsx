// app/(auth)/login.tsx
import { signIn } from "@/lib/auth";
import { Link } from "expo-router";
import React, { useState } from "react";
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      await signIn(email.trim(), password);
      // Navigation handled automatically by _layout.tsx
    } catch (e: any) {
      switch (e.code) {
        case "auth/invalid-credential":
        case "auth/wrong-password":
        case "auth/user-not-found":
          setError("Invalid email or password.");
          break;
        case "auth/too-many-requests":
          setError("Too many attempts. Try again later.");
          break;
        default:
          setError("Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-brand-bg">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
        >
          <View className="flex-1 px-6 justify-center">
            {/* Header */}
            <View className="mb-10">
              <Text className="text-brand-accent text-xs tracking-widest uppercase mb-2">
                Welcome back
              </Text>
              <Text className="text-brand-text text-4xl font-bold">
                Sign In
              </Text>
              <Text className="text-brand-sub text-sm mt-2">
                Your tasks are waiting for you.
              </Text>
            </View>

            {/* Form */}
            <View className="gap-4 mb-2">
              <View>
                <Text className="text-brand-sub text-xs uppercase tracking-widest mb-2">
                  Email
                </Text>
                <TextInput
                  className="bg-brand-card border border-brand-border rounded-xl px-4 py-3.5 text-brand-text text-base"
                  placeholder="you@example.com"
                  placeholderTextColor="#555555"
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  returnKeyType="next"
                />
              </View>

              <View>
                <Text className="text-brand-sub text-xs uppercase tracking-widest mb-2">
                  Password
                </Text>
                <TextInput
                  className="bg-brand-card border border-brand-border rounded-xl px-4 py-3.5 text-brand-text text-base"
                  placeholder="••••••••"
                  placeholderTextColor="#555555"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  returnKeyType="done"
                  onSubmitEditing={handleLogin}
                />
              </View>
            </View>

            {/* Error */}
            {error && (
              <Text className="text-red-400 text-sm mt-3 mb-1">{error}</Text>
            )}

            {/* Login Button */}
            <TouchableOpacity
              onPress={handleLogin}
              disabled={loading}
              className="bg-brand-accent rounded-xl py-4 items-center mt-6"
            >
              {loading ? (
                <ActivityIndicator color="#000000" />
              ) : (
                <Text className="text-black font-bold text-base">Sign In</Text>
              )}
            </TouchableOpacity>

            {/* Link to Signup */}
            <View className="flex-row justify-center mt-6">
              <Text className="text-brand-sub text-sm">
                Don't have an account?{" "}
              </Text>
              <Link href="/(auth)/signup">
                <Text className="text-brand-accent text-sm font-semibold">
                  Sign Up
                </Text>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
