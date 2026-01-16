import { StyleSheet, Text, View } from "react-native";
import { colors } from "../../theme/colors";

export default function FooterColumn({ title, children }) {
  return (
    <View style={styles.col}>
      <Text style={styles.h3}>{title}</Text>
      <View>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  col: {
    flexGrow: 1,
    flexBasis: 260,
    maxWidth: 300,
  },
  h3: {
    marginTop: 0,
    marginRight: 0,
    marginBottom: 8,
    marginLeft: 0,
    fontSize: 16,
    fontWeight: "700",
    color: colors.fg,
  },
});
