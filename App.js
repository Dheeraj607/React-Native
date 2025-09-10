import React, { useMemo, useState } from "react";
import { StatusBar } from "react-native";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";

import ProductDetailsScreen from "./src/screens/ProductDetailsScreen";
import CartScreen from "./src/screens/CartScreen";
import HomePlaceholder from "./src/screens/HomePlaceholder";
import OrdersScreen from "./src/screens/OrdersScreen";
import WishlistScreen from "./src/screens/WishlistScreen";
import AccountScreen from "./src/screens/AccountScreen";
export const CartContext = React.createContext({
  items: [],
  addItem: () => {},
  clear: () => {},
});

const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();



function TabsNavigator() {
  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: { height: 60, paddingBottom: 6 },
        tabBarLabelStyle: { fontSize: 12 },
        tabBarIcon: ({ color, size }) => {
          let iconName;
          switch (route.name) {
            case "Home": iconName = "home-outline"; break;
            case "Orders": iconName = "receipt-outline"; break;
            case "Cart": iconName = "cart-outline"; break;
            case "Wishlist": iconName = "heart-outline"; break;
            case "Account": iconName = "person-outline"; break;
            default: iconName = "alert-circle-outline";
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tabs.Screen name="Home" component={HomePlaceholder} />
      <Tabs.Screen name="Orders" component={OrdersScreen} />
      <Tabs.Screen name="Cart" component={CartScreen} />
      <Tabs.Screen name="Wishlist" component={WishlistScreen} />
      <Tabs.Screen name="Account" component={AccountScreen} />
    </Tabs.Navigator>
  );
}


export default function App() {
  const [items, setItems] = useState([]);

  const ctx = useMemo(
    () => ({
      items,
      addItem: (item) => setItems((prev) => [...prev, item]),
      clear: () => setItems([]),
    }),
    [items]
  );

  const navTheme = {
    ...DefaultTheme,
    colors: { ...DefaultTheme.colors, background: "#f6f7f9" },
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <CartContext.Provider value={ctx}>
        <NavigationContainer theme={navTheme}>
          <Stack.Navigator>
            {/* Bottom Tabs as main entry */}
            <Stack.Screen
              name="Main"
              component={TabsNavigator}
              options={{ headerShown: false }}
            />
            {/* Product Details page */}
            <Stack.Screen
              name="ProductDetails"
              component={ProductDetailsScreen}
              options={{ headerShown: false }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </CartContext.Provider>
    </SafeAreaProvider>
  );
}
