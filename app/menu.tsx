import menuImages from "@/constants/menuImages";
import { MENU_ITEMS } from "@/constants/menuItems";
import { Colors } from "@/constants/theme";
import {
  View,
  Text,
  Appearance,
  StyleSheet,
  ColorSchemeName,
  Platform,
  ScrollView,
  SafeAreaView,
  FlatList,
  Image,
} from "react-native";

export default function MenuScreen() {
  const colorScheme = Appearance.getColorScheme();
  const theme = Colors[colorScheme ?? "dark"];

  const styles = createStyles(theme, colorScheme);

  const Container = Platform.OS === "web" ? ScrollView : SafeAreaView;

  const separatorComp = <View style={styles.separator} />;

  const headerComp = <Text>Top of list</Text>;
  const footerComp = <Text>End of Menu</Text>;

  return (
    <Container>
      <FlatList
        data={MENU_ITEMS}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        ItemSeparatorComponent={() => separatorComp}
        ListHeaderComponent={headerComp}
        ListHeaderComponentStyle={{}}
        ListFooterComponent={footerComp}
        ListFooterComponentStyle={styles.footerComp}
        ListEmptyComponent={<Text>No items</Text>}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.row}>
            <View style={styles.menuTextRow}>
              <Text style={[styles.menuItemTitle, styles.menuItemText]}>
                {item.title}
              </Text>
              <Text style={styles.menuItemText}>{item.description}</Text>
            </View>
            <Image source={menuImages[index]} style={styles.menuImage} />
          </View>
        )}
      />
    </Container>
  );
}

function createStyles(
  theme: (typeof Colors)[keyof typeof Colors],
  colorScheme: ColorSchemeName
) {
  return StyleSheet.create({
    contentContainer: {
      paddingTop: 10,
      paddingBottom: 20,
      paddingHorizontal: 12,
      backgroundColor: theme.background,
    },
    separator: {
      height: 1,
      backgroundColor: colorScheme === "dark" ? "papayawhip" : "#000",
      width: "50%",
      maxWidth: 300,
      marginHorizontal: "auto",
      marginBottom: 10,
    },
    footerComp: {
      marginHorizontal: "auto",
    },
    row: {
      flexDirection: "row",
      width: "100%",
      maxWidth: 600,
      height: 100,
      marginBottom: 10,
      borderStyle: "solid",
      borderColor: colorScheme === "dark" ? "papayawhip" : "#000",
      borderWidth: 1,
      borderRadius: 20,
      overflow: "hidden",
      marginHorizontal: "auto",
    },
    menuTextRow: {
      width: "65%",
      paddingTop: 10,
      paddingLeft: 10,
      paddingRight: 5,
      flexGrow: 1,
    },
    menuItemTitle: {
      fontSize: 18,
      textDecorationLine: "underline",
    },
    menuItemText: {
      color: theme.text,
    },
    menuImage: {
      width: 100,
      height: 100,
    },
  });
}
