// app/index.tsx
import { AddTodoInput } from "@/components/AddTodoInput";
import { TodoItem } from "@/components/TodoItem";
import { useAuth } from "@/context/AuthContext";
import { useTodos } from "@/hooks/useTodos";
import { logOut } from "@/lib/auth";
import React, { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Filter = "all" | "active" | "done";

export default function HomeScreen() {
  const { user } = useAuth();
  const { todos, loading, error, add, toggle, remove } = useTodos();
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "done") return t.completed;
    return true;
  });

  const doneCount = todos.filter((t) => t.completed).length;
  const totalCount = todos.length;
  const FILTERS: Filter[] = ["all", "active", "done"];

  return (
    <SafeAreaView className="flex-1 bg-brand-bg">
      <View className="flex-1 px-5 pt-6">
        {/* Header */}
        <View className="flex-row items-start justify-between mb-6">
          <View>
            <Text className="text-brand-text text-3xl font-bold">My Tasks</Text>
            <Text className="text-brand-sub text-sm mt-1">
              {doneCount}/{totalCount} completed
            </Text>
            {user?.email && (
              <Text className="text-brand-muted text-xs mt-1" numberOfLines={1}>
                {user.email}
              </Text>
            )}
          </View>

          {/* Logout */}
          <TouchableOpacity
            onPress={logOut}
            className="bg-brand-card border border-brand-border rounded-xl px-4 py-2 mt-1"
          >
            <Text className="text-brand-sub text-sm">Sign Out</Text>
          </TouchableOpacity>
        </View>

        {/* Add Input */}
        <AddTodoInput onAdd={add} />

        {/* Filter Tabs */}
        <View className="flex-row gap-2 mb-5">
          {FILTERS.map((f) => (
            <TouchableOpacity
              key={f}
              onPress={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full border ${
                filter === f
                  ? "bg-brand-accent border-brand-accent"
                  : "border-brand-border bg-transparent"
              }`}
            >
              <Text
                className={`text-xs font-semibold capitalize ${
                  filter === f ? "text-black" : "text-brand-sub"
                }`}
              >
                {f}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Error */}
        {error && (
          <Text className="text-red-400 text-sm mb-3 text-center">{error}</Text>
        )}

        {/* List */}
        {loading ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator color="#f5c518" size="large" />
            <Text className="text-brand-sub mt-3 text-sm">
              Loading from Firestore...
            </Text>
          </View>
        ) : filtered.length === 0 ? (
          <View className="flex-1 items-center justify-center">
            <Text className="text-4xl mb-3">
              {filter === "done" ? "🏆" : "✨"}
            </Text>
            <Text className="text-brand-sub text-base text-center">
              {filter === "done"
                ? "Nothing completed yet"
                : filter === "active"
                  ? "No active tasks"
                  : "Add your first task above"}
            </Text>
          </View>
        ) : (
          <FlatList
            data={filtered}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TodoItem todo={item} onToggle={toggle} onDelete={remove} />
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 32 }}
          />
        )}
      </View>
    </SafeAreaView>
  );
}
