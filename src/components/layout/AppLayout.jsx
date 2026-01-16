import { SafeAreaView, ScrollView, StyleSheet, View } from "react-native";
import { colors } from "../../theme/colors";
import Header from "./Header";
import Footer from "./Footer";
import HomeScreen from "../../screens/HomeScreen";

export default function AppLayout() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.page}>
        <Header />

        <ScrollView contentContainerStyle={styles.main}>
          <HomeScreen />
        </ScrollView>

        <Footer />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  page: {
    flex: 1,
    width: "100%",
  },
  main: {
    flexGrow: 1,
    backgroundColor: colors.surface,
    paddingTop: 16,
    paddingRight: 16,
    paddingBottom: 16,
    paddingLeft: 16,
  },
});
