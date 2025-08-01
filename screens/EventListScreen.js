import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View, FlatList, Image } from "react-native";
import { collection, getDocs } from "firebase/firestore";
import { FirebaseDB } from "../config/FirebaseConfig";
import { SafeAreaView } from "react-native-safe-area-context";

const EventListScreen = ({ navigation }) => {
  const [eventList, setEventList] = useState([]);

  const getAllEvents = async () => {
    try {
      const collectionRef = collection(FirebaseDB, "Events");
      const eventDocs = await getDocs(collectionRef);
      const localEvents = [];
  
      
      eventDocs.forEach((doc) => {
        const data = doc.data();
        
        const dateString = data.date instanceof Object && data.date.toDate 
          ? data.date.toDate().toISOString()
          : data.date;
        
        const event = {
          id: doc.id,
          ...data,
          date: dateString
        };
        localEvents.push(event);
      });
      
      setEventList(localEvents);
    } catch (error) {
      console.log('Error fetching events:', error);
    }
  };

  useEffect(() => {
    getAllEvents();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return 'Date not available';
    
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return 'Invalid Date';
      
      return date.toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    } catch (error) {
      console.log('Date formatting error:', error);
      return 'Date not available';
    }
  };

  const EventItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.eventCard}
      onPress={() => navigation.navigate("EventDetail", { eventId: item.id })}
    >
      <Image 
        source={{ uri: item.imageUrl }} 
        style={styles.eventImage}
        onError={(e) => console.log('Image loading error:', e.nativeEvent.error)}
      />
      <View style={styles.contentContainer}>
        <Text style={styles.title}>{item.title || 'Untitled Event'}</Text>
        
        <View style={styles.dateLocationContainer}>
          <Text style={styles.date}>{formatDate(item.date)}</Text>
          <Text style={styles.location}>{item.location || 'Location TBA'}</Text>
        </View>

        <View style={styles.footer}>
          <View style={styles.categoryPill}>
            <Text style={styles.categoryText}>{item.category || 'Uncategorized'}</Text>
          </View>
          <Text style={styles.price}>${item.price || 'Free'}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.headerTitle}>Upcoming Events</Text>
        <Text style={styles.headerSubtitle}>Discover amazing events near you</Text>
      </View>
      
      {eventList.length > 0 ? (
        <FlatList
          data={eventList}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <EventItem item={item} />}
          contentContainerStyle={styles.listContainer}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No events available</Text>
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
  headerContainer: {
    padding: 20,
    backgroundColor: 'white',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666',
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
    height: 200,
    resizeMode: 'cover',
  },
  contentContainer: {
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  dateLocationContainer: {
    marginBottom: 12,
  },
  date: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
  },
  location: {
    fontSize: 14,
    color: '#666',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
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
    fontWeight: '500',
  },
  price: {
    fontSize: 18,
    fontWeight: '600',
    color: '#10ac84',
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
    textAlign: 'center',
  },
});

export default EventListScreen;
