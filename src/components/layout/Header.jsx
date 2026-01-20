import { StyleSheet, View } from "react-native";
import { colors } from "../../theme/colors";
import Logo from "../ui/Logo";
import SearchBar from "../ui/SearchBar";
import DarkToggle from "../ui/DarkToggle";
import AuthButtons from "../ui/AuthButtons";
import NavMenu from "../ui/NavMenu";

export default function Header({ current, onNavigate }) {
  return (
    <View style={styles.header}>
      <View style={styles.inner}>
        <Logo />

        <View style={styles.searchWrap}>
          <SearchBar />
        </View>

        <View style={styles.right}>
          <DarkToggle />
          <AuthButtons />
        </View>
      </View>

      <View style={styles.menuRow}>
        {/* användar props här */}
        <NavMenu current={current} onNavigate={onNavigate} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
    paddingTop: 12,
    paddingRight: 16,
    paddingBottom: 12,
    paddingLeft: 16,
  },
  inner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    minHeight: 80,
  },
  searchWrap: {
    flex: 1,
    justifyContent: "center",
  },
  right: {
    alignItems: "flex-end",
    justifyContent: "center",
    gap: 10,
  },
  menuRow: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 6,
  },
});
