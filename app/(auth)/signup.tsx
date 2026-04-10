// app/(auth)/signup.tsx
import { signUp } from "@/lib/auth";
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

export default function SignupScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignup = async () => {
    if (!email.trim() || !password.trim() || !confirm.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      await signUp(email.trim(), password);
      // Navigation handled automatically by _layout.tsx
    } catch (e: any) {
      switch (e.code) {
        case "auth/email-already-in-use":
          setError("An account with this email already exists.");
          break;
        case "auth/invalid-email":
          setError("Please enter a valid email address.");
          break;
        case "auth/weak-password":
          setError("Password must be at least 6 characters.");
          break;
        default:
          setError("Sign up failed. Please try again.");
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
                Get started
              </Text>
              <Text className="text-brand-text text-4xl font-bold">
                Create Account
              </Text>
              <Text className="text-brand-sub text-sm mt-2">
                Start organizing your tasks today.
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
                  placeholder="Min. 6 characters"
                  placeholderTextColor="#555555"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  returnKeyType="next"
                />
              </View>

              <View>
                <Text className="text-brand-sub text-xs uppercase tracking-widest mb-2">
                  Confirm Password
                </Text>
                <TextInput
                  className="bg-brand-card border border-brand-border rounded-xl px-4 py-3.5 text-brand-text text-base"
                  placeholder="Re-enter password"
                  placeholderTextColor="#555555"
                  value={confirm}
                  onChangeText={setConfirm}
                  secureTextEntry
                  returnKeyType="done"
                  onSubmitEditing={handleSignup}
                />
              </View>
            </View>

            {/* Error */}
            {error && (
              <Text className="text-red-400 text-sm mt-3 mb-1">{error}</Text>
            )}

            {/* Signup Button */}
            <TouchableOpacity
              onPress={handleSignup}
              disabled={loading}
              className="bg-brand-accent rounded-xl py-4 items-center mt-6"
            >
              {loading ? (
                <ActivityIndicator color="#000000" />
              ) : (
                <Text className="text-black font-bold text-base">
                  Create Account
                </Text>
              )}
            </TouchableOpacity>

            {/* Link to Login */}
            <View className="flex-row justify-center mt-6">
              <Text className="text-brand-sub text-sm">
                Already have an account?{" "}
              </Text>
              <Link href="/(auth)/login">
                <Text className="text-brand-accent text-sm font-semibold">
                  Sign In
                </Text>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
