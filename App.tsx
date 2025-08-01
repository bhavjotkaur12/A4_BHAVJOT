// App.js
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import EventStack from "./screens/EventStack";
import FavoriteStack from "./screens/FavoriteStack";
import { Image } from "react-native";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) => {
            let iconSource;
            if (route.name === "EventStack") {
              iconSource = require('./assets/calendar.png');
            } else if (route.name === "FavoriteStack") {
              iconSource = require('./assets/heart.png');
            }
            return (
              <Image
                source={iconSource}
                style={{
                  width: size,
                  height: size,
                  tintColor: color,
                  opacity: focused ? 1 : 0.5
                }}
                resizeMode="contain"
              />
            );
          },
          tabBarActiveTintColor: "#10ac84",
        })}
      >
        <Tab.Screen 
          component={EventStack} 
          name="EventStack" 
          options={{ title: "Events" }}
        />
        <Tab.Screen 
          component={FavoriteStack} 
          name="FavoriteStack" 
          options={{ title: "Favorites" }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}