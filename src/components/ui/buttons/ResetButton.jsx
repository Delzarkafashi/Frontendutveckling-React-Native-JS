import { Pressable, Text, StyleSheet } from "react-native";

export default function ResetButton({ text = "Rensa", onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.btn, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={text}
    >
      <Text style={styles.text}>{text}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    borderWidth: 1,
    borderColor: "#22293a",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14
  },
  text: {
    color: "#e6e8ee",
    fontWeight: "700",
    textAlign: "center"
  },
  pressed: {
    transform: [{ translateY: 1 }]
  }
});
