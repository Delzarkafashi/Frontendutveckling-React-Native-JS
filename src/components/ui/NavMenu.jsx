import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../../theme/colors";

export default function NavMenu({ current, onNavigate }) {
  return (
    <View style={styles.menu}>
      <Pressable
        style={[styles.link, current === "home" && styles.active]}
        onPress={() => onNavigate("home")}
      >
        <Text style={styles.text}>Home</Text>
      </Pressable>

      <Pressable
        style={[styles.link, current === "products" && styles.active]}
        onPress={() => onNavigate("products")}
      >
        <Text style={styles.text}>Produkter</Text>
      </Pressable>

      <Pressable
        style={[styles.link, current === "contact" && styles.active]}
        onPress={() => onNavigate("contact")}
      >
        <Text style={styles.text}>Kontakt</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  menu: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
    paddingTop: 5,
    paddingRight: 16,
    paddingBottom: 5,
    paddingLeft: 16,
    borderRadius: 12,
  },
  link: {
    paddingTop: 6,
    paddingRight: 14,
    paddingBottom: 6,
    paddingLeft: 14,
    borderRadius: 10,
  },
  active: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
  },
  text: {
    color: colors.fg,
    fontWeight: "600",
  },
});
