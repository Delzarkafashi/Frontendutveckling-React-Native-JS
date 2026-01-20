import { Pressable, Text, StyleSheet } from "react-native";

export default function SubmitButton({ text = "Skicka", onPress, disabled }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.btn,
        styles.submit,
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed
      ]}
      accessibilityRole="button"
      accessibilityLabel={text}
    >
      <Text style={styles.textDark}>{text}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14
  },
  submit: {
    backgroundColor: "#5a7cff",
    borderColor: "#2d3a66"
  },
  textDark: {
    color: "#0b0c10",
    fontWeight: "700",
    textAlign: "center"
  },
  pressed: {
    transform: [{ translateY: 1 }]
  },
  disabled: {
    opacity: 0.5
  }
});
