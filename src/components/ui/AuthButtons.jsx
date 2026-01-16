import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../../theme/colors";

export default function AuthButtons() {
  return (
    <View style={styles.row}>
      <Pressable style={styles.btn} onPress={() => {}}>
        <Text style={styles.text}>Login</Text>
      </Pressable>

      <Pressable style={styles.btn} onPress={() => {}}>
        <Text style={styles.text}>Sign up</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: 8,
  },
  btn: {
    paddingTop: 6,
    paddingRight: 14,
    paddingBottom: 6,
    paddingLeft: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
  },
  text: {
    color: colors.fg,
    fontSize: 13,
    fontWeight: "600",
  },
});
