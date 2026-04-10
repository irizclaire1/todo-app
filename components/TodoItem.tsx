// components/TodoItem.tsx
import { Todo } from "@/lib/todos";
import React from "react";
import { Pressable, Text, TouchableOpacity, View } from "react-native";

interface Props {
  todo: Todo;
  onToggle: (id: string, completed: boolean) => void;
  onDelete: (id: string) => void;
}

export function TodoItem({ todo, onToggle, onDelete }: Props) {
  return (
    <View className="flex-row items-center bg-brand-card border border-brand-border rounded-xl px-4 py-3 mb-3">
      {/* Checkbox */}
      <Pressable
        onPress={() => onToggle(todo.id, todo.completed)}
        className={`w-6 h-6 rounded-full border-2 items-center justify-center mr-3 ${
          todo.completed
            ? "bg-brand-accent border-brand-accent"
            : "border-brand-muted bg-transparent"
        }`}
      >
        {todo.completed && (
          <Text className="text-black text-xs font-bold">✓</Text>
        )}
      </Pressable>

      {/* Text */}
      <Text
        className={`flex-1 text-base ${
          todo.completed ? "line-through text-brand-muted" : "text-brand-text"
        }`}
      >
        {todo.text}
      </Text>

      {/* Delete */}
      <TouchableOpacity
        onPress={() => onDelete(todo.id)}
        className="ml-2 w-7 h-7 items-center justify-center rounded-full bg-brand-border"
      >
        <Text className="text-brand-sub text-sm">✕</Text>
      </TouchableOpacity>
    </View>
  );
}
