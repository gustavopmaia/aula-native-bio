import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { CarrinhoProvider } from "../context/CarrinhoContext";
export default function Layout() {
  return (
    <CarrinhoProvider>
      <Tabs>
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ color }) => (
              <Ionicons name="home" size={24} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="carrinho"
          options={{
            title: "Carrinho",
            tabBarIcon: ({ color }) => (
              <Ionicons name="cart" size={24} color={color} />
            ),
          }}
        />
      </Tabs>
    </CarrinhoProvider>
  );
}
