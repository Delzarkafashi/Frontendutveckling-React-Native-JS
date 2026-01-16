import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../../theme/colors";

export default function FooterLinks({ items }) {
  return (
    <View style={styles.list}>
      {items.map((item) => (
        <Pressable key={item.id} style={styles.row} onPress={() => {}}>
          <Text style={styles.icon}>•</Text>
          <Text style={styles.text}>{item.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 6,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  icon: {
    width: 20,
    textAlign: "center",
    color: colors.fg,
  },
  text: {
    color: colors.fg,
  },
});
