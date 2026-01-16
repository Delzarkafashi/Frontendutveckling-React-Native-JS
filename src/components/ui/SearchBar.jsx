import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { colors } from "../../theme/colors";

export default function SearchBar() {
  return (
    <View style={styles.row}>
      <TextInput
        placeholder="Sok produkter..."
        placeholderTextColor={colors.muted}
        style={styles.input}
      />
      <Pressable style={styles.btn} onPress={() => {}}>
        <Text style={styles.btnText}>Sok</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    width: "100%",
    maxWidth: 700,
    alignSelf: "center",
  },
  input: {
    flex: 1,
    paddingTop: 10,
    paddingRight: 12,
    paddingBottom: 10,
    paddingLeft: 12,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    color: colors.fg,
  },
  btn: {
    paddingTop: 10,
    paddingRight: 18,
    paddingBottom: 10,
    paddingLeft: 18,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  btnText: {
    color: colors.fg,
    fontWeight: "600",
  },
});
