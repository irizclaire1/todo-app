// components/AddTodoInput.tsx
import React, { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

interface Props {
  onAdd: (text: string) => void;
}

export function AddTodoInput({ onAdd }: Props) {
  const [value, setValue] = useState("");

  const handleSubmit = () => {
    if (!value.trim()) return;
    onAdd(value);
    setValue("");
  };

  return (
    <View className="flex-row items-center gap-2 mb-6">
      <TextInput
        className="flex-1 bg-brand-card border border-brand-border rounded-xl px-4 py-3 text-brand-text text-base"
        placeholder="Add a task..."
        placeholderTextColor="#555555"
        value={value}
        onChangeText={setValue}
        onSubmitEditing={handleSubmit}
        returnKeyType="done"
      />
      <TouchableOpacity
        onPress={handleSubmit}
        className="bg-brand-accent rounded-xl px-4 py-3 items-center justify-center"
      >
        <Text className="text-black font-bold text-lg">+</Text>
      </TouchableOpacity>
    </View>
  );
}
