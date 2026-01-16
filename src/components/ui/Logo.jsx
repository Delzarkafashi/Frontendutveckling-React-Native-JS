import { Image, StyleSheet, View } from "react-native";
import { colors } from "../../theme/colors";

export default function Logo() {
  return (
    <View style={styles.logo}>
      <Image
        source={require("../../../assets/icon.png")}
        style={styles.img}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  logo: {
    width: 110,
    height: 110,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  img: {
    width: "90%",
    height: "90%",
  },
});
