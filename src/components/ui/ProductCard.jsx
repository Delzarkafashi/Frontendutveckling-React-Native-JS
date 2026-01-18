import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View, Image } from "react-native";
import { colors } from "../../theme/colors";
import { calcDiscountPrice } from "../../functions/calcDiscountPrice";

export default function ProductCard() {
  const product = {
    id: "vinter-sko-2",
    name: "Vinterstovlar",
    colors: ["rod", "svart", "vit"],
    sizes: ["S", "M", "L"],
    basePrice: 749,
    discountPercent: 10,
    description: "Varma vinterstovlar med bra grepp for kalla dagar.",
    inStock: true,
    image: require("../../../assets/images/Vinterstovlar_vit.png"),
  };

  const [inStock, setInStock] = useState(product.inStock);

  const discountedPrice = useMemo(() => calcDiscountPrice(product), []);

  return (
    <View style={styles.parent} accessibilityLabel={`Produkt ${product.name}`}>
      <View style={styles.card}>
        <Text style={styles.title}>{product.name}</Text>

        <View style={styles.imageBox}>
          {product.discountPercent > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>-{product.discountPercent}%</Text>
            </View>
          )}

          <Image
            source={product.image}
            style={[styles.image, !inStock && styles.imageOut]}
            resizeMode="contain"
            blurRadius={!inStock ? 2 : 0}
          />

          {!inStock && (
            <View style={styles.outOverlay}>
              <Text style={styles.outText}>Slut i lager</Text>
            </View>
          )}
        </View>

        <Text style={styles.desc}>{product.description}</Text>

        <View style={styles.priceBox}>
          {product.discountPercent > 0 && (
            <Text style={styles.originalPrice}>{product.basePrice} kr</Text>
          )}
          <Text style={styles.discountedPrice}>
            {product.discountPercent > 0 ? discountedPrice : product.basePrice} kr
          </Text>
        </View>

        <Text style={styles.stock}>
          {inStock ? "Produkten finns i lager." : "Produkten är slut i lager."}
        </Text>

        <View style={styles.inlineRow}>
          <Text style={styles.inlineTitle}>Storlek:</Text>
          <View style={styles.inlineValues}>
            {product.sizes.map((size) => (
              <View key={size} style={styles.sizeChip}>
                <Text style={styles.sizeText}>{size}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.inlineRow}>
          <Text style={styles.inlineTitle}>Farg:</Text>
          <View style={styles.inlineValues}>
            {product.colors.map((c) => (
              <View
                key={c}
                style={[
                  styles.colorDot,
                  c === "rod" && styles.red,
                  c === "svart" && styles.black,
                  c === "vit" && styles.white,
                ]}
              />
            ))}
          </View>
        </View>

        <Pressable style={styles.btn} onPress={() => setInStock((p) => !p)}>
          <Text style={styles.btnText}>Köp</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  parent: {
    width: 320,
    height: 560,
    alignSelf: "center",
  },

  card: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.line,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 0 },
    elevation: 6,
  },

  title: {
    color: colors.fg,
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 10,
  },

  imageBox: {
    height: 220,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    position: "relative",
    marginBottom: 10,
  },

  image: {
    width: "100%",
    height: "100%",
  },

  imageOut: {
    opacity: 0.55,
  },

  badge: {
    position: "absolute",
    top: 10,
    left: 55,
    backgroundColor: "#e11d48",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    zIndex: 2,
  },

  badgeText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 12,
  },

  outOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.35)",
    zIndex: 3,
  },

  outText: {
    color: "#fff",
    fontWeight: "700",
    backgroundColor: "rgba(0,0,0,0.55)",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },

  desc: {
    color: colors.muted,
    textAlign: "center",
    fontSize: 13,
    marginBottom: 10,
    paddingHorizontal: 8,
    lineHeight: 18,
  },

  priceBox: {
    alignItems: "center",
    gap: 4,
    marginBottom: 6,
  },

  originalPrice: {
    color: "#e11d48",
    textDecorationLine: "line-through",
    fontSize: 13,
  },

  discountedPrice: {
    color: colors.fg,
    fontWeight: "700",
    fontSize: 16,
  },

  stock: {
    color: colors.muted,
    textAlign: "center",
    fontSize: 12,
    marginBottom: 12,
  },

  inlineRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginBottom: 10,
  },

  inlineTitle: {
    color: colors.fg,
    fontSize: 13,
    fontWeight: "700",
  },

  inlineValues: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  sizeChip: {
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    minWidth: 34,
    alignItems: "center",
  },

  sizeText: {
    color: colors.fg,
    fontSize: 12,
    fontWeight: "700",
  },

  colorDot: {
    width: 18,
    height: 18,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: colors.line,
  },

  red: { backgroundColor: "red" },
  black: { backgroundColor: "black" },
  white: { backgroundColor: "white" },

  btn: {
    marginTop: "auto",
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: "#3e5ea3",
    borderRadius: 8,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },

  btnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },
});
