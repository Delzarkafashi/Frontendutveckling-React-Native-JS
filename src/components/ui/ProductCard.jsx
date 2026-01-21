import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../../theme/colors";
import { calcDiscountPrice } from "../../functions/calcDiscountPrice";

export default function ProductCard({ product }) {
  if (!product) return null;

  const discounted = calcDiscountPrice(product);

  const fullDesc = (product.description || "").trim();
  const words = fullDesc ? fullDesc.split(" ") : [];
  const shortDesc =
    words.length > 10 ? words.slice(0, 10).join(" ") + " ..." : fullDesc;

  return (
    <View style={styles.parent}>
      <View style={[styles.card, !product.inStock && styles.cardOut]}>
        <Text style={styles.title}>{product.name}</Text>

        <View style={styles.imageWrap}>
          {product.discountPercent > 0 ? (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                -{product.discountPercent}%
              </Text>
            </View>
          ) : null}

          <Image
            source={{ uri: product.image }}
            style={[styles.image, !product.inStock && styles.imageOut]}
            resizeMode="cover"
          />

          {!product.inStock ? (
            <View style={styles.outOverlay}>
              <Text style={styles.outText}>Slut i lager</Text>
            </View>
          ) : null}
        </View>

        <Text style={styles.desc}>{shortDesc}</Text>

        <View style={styles.priceWrap}>
          {discounted !== product.basePrice ? (
            <>
              <Text style={styles.originalPrice}>
                {product.basePrice} kr
              </Text>
              <Text style={styles.discountedPrice}>
                {discounted} kr
              </Text>
            </>
          ) : (
            <Text style={styles.discountedPrice}>
              {product.basePrice} kr
            </Text>
          )}
        </View>

        <View style={styles.rowCenter}>
          <Text style={styles.label}>Storlek:</Text>
          <View style={styles.rowGap}>
            {["S", "M", "L"].map((size) => {
              const unavailable = !product.sizes.includes(size);
              return (
                <View
                  key={size}
                  style={[
                    styles.sizeBtn,
                    unavailable && styles.sizeUnavailable,
                  ]}
                >
                  <Text style={styles.sizeText}>{size}</Text>
                  {unavailable ? <View style={styles.unavailableLine} /> : null}
                </View>
              );
            })}
          </View>
        </View>

        <View style={styles.rowCenter}>
          <Text style={styles.label}>Färg:</Text>
          <View style={styles.rowGap}>
            {(product.colors || []).map((c) => (
              <View
                key={c}
                style={[
                  styles.colorDot,
                  c === "röd" && styles.red,
                  c === "svart" && styles.black,
                  c === "vit" && styles.white,
                ]}
              />
            ))}
          </View>
        </View>

        <Pressable style={styles.buyBtn} onPress={() => {}}>
          <Text style={styles.buyText}>Köp</Text>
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
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 12,
    paddingTop: 12,
    paddingRight: 12,
    paddingBottom: 12,
    paddingLeft: 12,
  },
  cardOut: {
    opacity: 0.9,
  },
  title: {
    textAlign: "center",
    fontWeight: "700",
    fontSize: 18,
    color: colors.fg,
    marginBottom: 10,
  },
  imageWrap: {
    alignSelf: "center",
    width: 170,
    height: 190,
    borderRadius: 8,
    overflow: "hidden",
    position: "relative",
    marginBottom: 8,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  imageOut: {
    opacity: 0.45,
  },
  outOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  outText: {
    color: "#ffffff",
    fontWeight: "800",
    paddingTop: 8,
    paddingRight: 12,
    paddingBottom: 8,
    paddingLeft: 12,
    borderRadius: 6,
    backgroundColor: "rgba(0,0,0,0.55)",
  },
  badge: {
    position: "absolute",
    top: 10,
    left: 6,
    paddingTop: 4,
    paddingRight: 10,
    paddingBottom: 4,
    paddingLeft: 10,
    borderRadius: 999,
    backgroundColor: "#e11d48",
    zIndex: 2,
  },
  badgeText: {
    color: "#ffffff",
    fontWeight: "800",
    fontSize: 12,
  },
  desc: {
    textAlign: "center",
    color: colors.muted,
    paddingRight: 8,
    paddingLeft: 8,
    marginBottom: 10,
  },
  priceWrap: {
    alignItems: "center",
    gap: 4,
    marginBottom: 12,
  },
  originalPrice: {
    color: "#e11d48",
    textDecorationLine: "line-through",
    fontWeight: "700",
  },
  discountedPrice: {
    color: colors.fg,
    fontWeight: "800",
    fontSize: 17,
  },
  rowCenter: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  label: {
    color: colors.fg,
    fontWeight: "700",
    marginBottom: 6,
  },
  rowGap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    justifyContent: "center",
  },
  sizeBtn: {
    paddingTop: 6,
    paddingRight: 12,
    paddingBottom: 6,
    paddingLeft: 12,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    borderRadius: 6,
    position: "relative",
    overflow: "hidden",
  },
  sizeText: {
    color: colors.fg,
    fontWeight: "700",
  },
  sizeUnavailable: {
    opacity: 0.6,
  },
  unavailableLine: {
    position: "absolute",
    left: 6,
    right: 6,
    top: "50%",
    height: 2,
    backgroundColor: "#e11d48",
  },
  colorDot: {
    width: 20,
    height: 20,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: colors.line,
  },
  red: {
    backgroundColor: "red",
  },
  black: {
    backgroundColor: "black",
  },
  white: {
    backgroundColor: "white",
  },
  buyBtn: {
    height: 42,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: "#2f4a84",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
  },
  buyText: {
    color: colors.fg,
    fontWeight: "800",
  },
});
