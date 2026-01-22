import { FlatList, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { colors } from "../theme/colors";
import ProductCard from "../components/ui/ProductCard";
import { useProducts } from "../utils/useProducts";

export default function ProductsScreen() {
  const { width } = useWindowDimensions();
  const { products, loading } = useProducts();

  const CARD_WIDTH = 320;
  const GAP = 24;
  const numColumns = Math.max(1, Math.floor(width / (CARD_WIDTH + GAP)));

  if (loading) {
    return (
      <View style={styles.box}>
        <Text style={styles.title}>Laddar produkter...</Text>
      </View>
    );
  }

  return (
    <View style={styles.box}>
      <Text style={styles.title}>Produkter</Text>

      <FlatList
        key={numColumns}
        data={products}
        numColumns={numColumns}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={numColumns > 1 && styles.row}
        contentContainerStyle={styles.grid}
        renderItem={({ item }) => <ProductCard product={item} />}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  box: {
    flex: 1,
    backgroundColor: colors.surface,
    paddingTop: 16,
  },
  title: {
    color: colors.fg,
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 16,
  },
  grid: {
    paddingBottom: 24,
    alignItems: "center",
  },
  row: {
    gap: 24,
    justifyContent: "center",
  },
});
