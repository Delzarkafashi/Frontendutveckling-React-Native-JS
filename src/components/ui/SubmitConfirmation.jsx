import { View, Text, StyleSheet } from "react-native";

export default function SubmitConfirmation({ message }) {
  if (!message) return null;

  return (
    <View style={styles.box}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    marginTop: 14,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#22293a",
    backgroundColor: "#101218",
  },
  text: {
    color: "#e6e8ee",
  },
});
