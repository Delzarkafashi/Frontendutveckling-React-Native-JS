import { Image, Pressable, StyleSheet, Text, View, } from "react-native";
import { useState } from "react";
import { colors } from "../../theme/colors";
import { calcDiscountPrice } from "../../functions/calcDiscountPrice";
import { getProductImageSource, getShortDescription } from "../../utils/productCardHelpers";
import { getImageSourceByColor } from "../../utils/productImageHelpers";


export default function ProductCard({ product }) {
  if (!product) return null;

  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const imgSource = getImageSourceByColor(product.image, selectedColor);
  const shortDesc = getShortDescription(product.description, 10);

  const discounted = calcDiscountPrice(product);
  const hasDiscount = product.discountPercent > 0;
  const isOut = !product.inStock;

  return (
    <View style={styles.parent}>
      <View style={[styles.card, isOut && styles.cardOut]}>
        <Text style={styles.title}>{product.name}</Text>
        <View style={styles.imageWrap}>
          <View style={[styles.badge, !hasDiscount && styles.badgeHidden]}>
            <Text style={styles.badgeText}>-{product.discountPercent}%</Text>
          </View>
          <Image source={imgSource} style={styles.image} resizeMode="cover" />
          {isOut ? (
            <View style={styles.outOverlay}>
              <Text style={styles.outText}>Slut i lager</Text>
            </View>
          ) : null}
        </View>
        <View style={styles.descWrap}>
          <Text style={styles.desc} numberOfLines={3}>
            {shortDesc}
          </Text>
        </View>

        <View style={styles.priceWrap}>
          <Text
            style={[
              styles.originalPrice,
              !hasDiscount && styles.originalPricePlaceholder,
            ]}
          >
            {product.basePrice} kr
          </Text>
          <Text style={styles.discountedPrice}>{discounted} kr</Text>
        </View>
        <View style={styles.metaWrap}>
          <View style={styles.block}>
            <Text style={styles.label}>Storlek:</Text>
            <View style={styles.rowGap}>
              {["S", "M", "L"].map((size) => {
                const unavailable = !product.sizes.includes(size);
                return (
                  <View
                    key={size}
                    style={[styles.sizeBtn, unavailable && styles.sizeUnavailable]}
                  >
                    <Text style={styles.sizeText}>{size}</Text>
                    {unavailable ? <View style={styles.unavailableLine} /> : null}
                  </View>
                );
              })}
            </View>
          </View>
          <View style={styles.block}>
            <Text style={styles.label}>Ej tillgängliga:</Text>
            <View style={styles.rowGap}>
              {["röd", "svart", "vit"].map((color) => {
                const unavailable = !product.colors.includes(color);
                return (
                  <Pressable
                    key={color}
                    disabled={unavailable}
                    onPress={() => setSelectedColor(color)}
                    style={[
                      styles.colorDot,
                      color === "röd" && styles.red,
                      color === "svart" && styles.black,
                      color === "vit" && styles.white,
                      unavailable && styles.colorUnavailable,
                    ]}
                  >
                    {unavailable && (
                      <>
                        <View style={styles.crossLine1} />
                        <View style={styles.crossLine2} />
                      </>
                    )}
                  </Pressable>
                );
              })}
            </View>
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
    opacity: 0.92,
  },
  title: {
    textAlign: "center",
    fontWeight: "700",
    fontSize: 18,
    color: colors.fg,
    marginBottom: 10,
    minHeight: 24,
  },
  imageWrap: {
    alignSelf: "center",
    width: 170,
    height: 190,
    borderRadius: 8,
    overflow: "hidden",
    position: "relative",
    marginBottom: 10,
  },
  image: {
    width: "100%",
    height: "100%",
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
  badgeHidden: {
    opacity: 0,
  },
  badgeText: {
    color: "#ffffff",
    fontWeight: "800",
    fontSize: 12,
  },

  descWrap: {
    minHeight: 54,
    justifyContent: "center",
    marginBottom: 10,
  },
  desc: {
    textAlign: "center",
    color: colors.muted,
    paddingRight: 8,
    paddingLeft: 8,
    lineHeight: 18,
  },

  priceWrap: {
    minHeight: 54,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  originalPrice: {
    color: "#e11d48",
    textDecorationLine: "line-through",
    fontWeight: "700",
    marginBottom: 4,
  },
  originalPricePlaceholder: {
    opacity: 0,
  },
  discountedPrice: {
    color: colors.fg,
    fontWeight: "800",
    fontSize: 17,
  },

  metaWrap: {
    minHeight: 120,
    justifyContent: "center",
  },
  block: {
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
    minWidth: 38,
    alignItems: "center",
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
    marginTop: "auto",
  },
  buyText: {
    color: colors.fg,
    fontWeight: "800",
  },
  crossLine1: {
    position: "absolute",
    width: "100%",
    height: 2,
    backgroundColor: colors.line,
    top: "50%", 
    transform: [{ rotate: "45deg" }],
  },

  crossLine2: {
    position: "absolute",
    width: "100%",
    height: 2,
    backgroundColor: colors.line,
    top: "50%", 
    transform: [{ rotate: "-45deg" }],
  },

});
