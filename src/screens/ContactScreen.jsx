import { StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/colors";

export default function ContactScreen() {
  return (
    <View style={styles.box}>
      <Text style={styles.text}>Kontakt</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    minHeight: 800,
  },
  text: {
    color: colors.fg,
    fontSize: 18,
    fontWeight: "700",
  },
});
