import { Pressable, StyleSheet, Text } from "react-native";
import { colors } from "../../theme/colors";

export default function DarkToggle() {
  return (
    <Pressable style={styles.btn} onPress={() => {}}>
      <Text style={styles.icon}>moon</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    width: 70,
    height: 34,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    color: colors.fg,
    fontSize: 12,
    fontWeight: "700",
  },
});
