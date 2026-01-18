import { SafeAreaView, ScrollView, StyleSheet, View } from "react-native";
import { colors } from "../../theme/colors";
import Header from "./Header";
import Footer from "./Footer";
import HomeScreen from "../../screens/HomeScreen";

export default function AppLayout() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.page}>
        <Header />

        <View style={styles.main}>
          <HomeScreen />
        </View>

        <Footer />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  page: {
    flexGrow: 1,
  },

  main: {
    minHeight: 700,
    backgroundColor: colors.surface,
    padding: 16,
  },
});
