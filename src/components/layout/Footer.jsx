import { StyleSheet, Text, View } from "react-native";
import { colors } from "../../theme/colors";
import FooterColumn from "../ui/FooterColumn";
import FooterLinks from "../ui/FooterLinks";

export default function Footer() {
  return (
    <View style={styles.footer}>
      <View style={styles.footerGrid}>
        <FooterColumn title="Kontakt">
          <Text style={styles.p}>Strongheart Shop</Text>
          <Text style={styles.p}>E post: support@strongheart.se</Text>
          <Text style={styles.p}>Tel: 08 123 45 67</Text>
          <Text style={styles.p}>Oppet: Man Fre 10 16</Text>
        </FooterColumn>

        <FooterColumn title="Sociala medier">
          <FooterLinks
            items={[
              { id: "ig", label: "Instagram" },
              { id: "fb", label: "Facebook" },
              { id: "yt", label: "YouTube" },
            ]}
          />
        </FooterColumn>

        <FooterColumn title="Hjalp och info">
          <FooterLinks
            items={[
              { id: "cs", label: "Kundservice" },
              { id: "lr", label: "Leverans och returer" },
              { id: "kv", label: "Kopvillkor" },
              { id: "in", label: "Integritet" },
            ]}
          />
        </FooterColumn>
      </View>

      <View style={styles.meta}>
        <Text style={styles.metaText}>© Strongheart Shop</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingTop: 20,
    paddingRight: 16,
    paddingBottom: 20,
    paddingLeft: 16,
  },

  footerGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 20,
    justifyContent: "center",
    alignItems: "flex-start",
  },

  p: {
    marginTop: 0,
    marginRight: 0,
    marginBottom: 6,
    marginLeft: 0,
    color: colors.muted,
    fontSize: 13,
  },

  meta: {
    borderTopWidth: 1,
    borderTopColor: colors.line,
    marginTop: 18,
    paddingTop: 12,
    alignItems: "center",
  },
  metaText: {
    color: colors.muted,
    fontSize: 12,
  },
});
