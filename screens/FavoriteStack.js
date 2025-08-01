import { createNativeStackNavigator } from "@react-navigation/native-stack";
import FavoriteEventsScreen from "./FavoriteEventsScreen";
import EventDetailScreen from "./EventDetailScreen";

const Stack = createNativeStackNavigator();

const FavoriteStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="FavoritesList" 
        component={FavoriteEventsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="EventDetail" 
        component={EventDetailScreen}
      />
    </Stack.Navigator>
  );
};

export default FavoriteStack; 