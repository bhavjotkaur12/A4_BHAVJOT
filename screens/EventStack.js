import { createNativeStackNavigator } from "@react-navigation/native-stack";
import EventListScreen from "./EventListScreen";
import EventDetailScreen from "./EventDetailScreen";

const Stack = createNativeStackNavigator();

const EventStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen component={EventListScreen} name="EventList" />
      <Stack.Screen component={EventDetailScreen} name="EventDetail" />
    </Stack.Navigator>
  );
};

export default EventStack;
