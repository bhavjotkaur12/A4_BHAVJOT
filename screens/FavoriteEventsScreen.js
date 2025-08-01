// screens/FavoriteEventsScreen.js
import { useEffect, useState, useCallback } from "react";
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  FlatList, 
  Alert,
  Image 
} from "react-native";
import { 
  collection, 
  query, 
  where, 
  getDocs, 
  doc, 
  updateDoc 
} from "firebase/firestore";
import { FirebaseDB } from "../config/FirebaseConfig";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from '@react-navigation/native';

const FavoriteEventsScreen = ({ navigation }) => {
  const [favoriteEvents, setFavoriteEvents] = useState([]);

  const getFavoriteEvents = async () => {
    try {
      const q = query(
        collection(FirebaseDB, "Events"),
        where("isFavorite", "==", true)
      );
      const querySnapshot = await getDocs(q);
      const events = [];
      querySnapshot.forEach((doc) => {
        events.push({
          id: doc.id,
          ...doc.data()
        });
      });
      setFavoriteEvents(events);
    } catch (error) {
      console.log(error);
    }
  };

  const removeFavorite = async (eventId) => {
    try {
      const docRef = doc(FirebaseDB, "Events", eventId);
      await updateDoc(docRef, {
        isFavorite: false
      });
      getFavoriteEvents(); // Refresh the list
    } catch (error) {
      console.log(error);
    }
  };

  const clearAllFavorites = async () => {
    Alert.alert(
      "Clear All Favorites",
      "Are you sure you want to remove all favorites?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "OK",
          onPress: async () => {
            try {
              const promises = favoriteEvents.map(event => 
                updateDoc(doc(FirebaseDB, "Events", event.id), {
                  isFavorite: false
                })
              );
              await Promise.all(promises);
              getFavoriteEvents(); // Refresh the list
            } catch (error) {
              console.log(error);
            }
          }
        }
      ]
    );
  };

  useFocusEffect(
    useCallback(() => {
      getFavoriteEvents();
    }, [])
  );

  const EventItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.eventCard}
      onPress={() => navigation.navigate("EventDetail", { eventId: item.id })}
    >
      <Image source={{ uri: item.imageUrl }} style={styles.eventImage} />
      <View style={styles.contentContainer}>
        <Text style={styles.eventTitle}>{item.title}</Text>
        
        <View style={styles.dateLocationContainer}>
          <Text style={styles.dateText}>
            {new Date(item.date.seconds * 1000).toLocaleDateString()}
          </Text>
          <Text style={styles.locationText}>{item.location}</Text>
        </View>

        <View style={styles.footer}>
          <View style={styles.categoryPill}>
            <Text style={styles.categoryText}>{item.category}</Text>
          </View>
          <TouchableOpacity 
            style={styles.removeButton}
            onPress={() => removeFavorite(item.id)}
          >
            <Image 
              source={require('../assets/trash.png')}
              style={[styles.iconSmall, { tintColor: '#e74c3c' }]}
            />
            <Text style={styles.removeText}>Remove</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {favoriteEvents.length > 0 ? (
        <>
          <TouchableOpacity 
            style={styles.clearAllButton}
            onPress={clearAllFavorites}
          >
            <Image 
              source={require('../assets/trash.png')}
              style={[styles.iconSmall, { tintColor: '#fff' }]}
            />
            <Text style={styles.clearAllText}>Clear All Favorites</Text>
          </TouchableOpacity>

          <FlatList
            data={favoriteEvents}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <EventItem item={item} />}
            contentContainerStyle={styles.listContainer}
          />
        </>
      ) : (
        <View style={styles.emptyContainer}>
          <Image 
            source={require('../assets/heart.png')}
            style={[styles.emptyIcon, { tintColor: '#ccc' }]}
          />
          <Text style={styles.emptyText}>No favorite events yet</Text>
          <TouchableOpacity 
            style={styles.browseButton}
            onPress={() => navigation.navigate("EventStack")}
          >
            <Text style={styles.browseText}>Browse Events</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContainer: {
    padding: 16,
  },
  eventCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  eventImage: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  contentContainer: {
    padding: 16,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  dateLocationContainer: {
    marginBottom: 12,
  },
  dateText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  locationText: {
    fontSize: 14,
    color: '#666',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryPill: {
    backgroundColor: '#e8f5e9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  categoryText: {
    color: '#2e7d32',
    fontSize: 14,
  },
  removeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
  },
  removeText: {
    color: '#e74c3c',
    marginLeft: 6,
    fontSize: 14,
  },
  clearAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e74c3c',
    margin: 16,
    padding: 12,
    borderRadius: 8,
  },
  clearAllText: {
    color: '#fff',
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '500',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginTop: 16,
    marginBottom: 24,
  },
  browseButton: {
    backgroundColor: '#10ac84',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  browseText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  iconSmall: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
  },
  emptyIcon: {
    width: 48,
    height: 48,
    resizeMode: 'contain',
  },
});

export default FavoriteEventsScreen;


