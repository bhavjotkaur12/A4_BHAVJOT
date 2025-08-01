import { useEffect, useState } from "react";
import { StyleSheet, Text, View, TouchableOpacity, Image, ScrollView } from "react-native";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { FirebaseDB } from "../config/FirebaseConfig";
import { SafeAreaView } from "react-native-safe-area-context";

const EventDetailScreen = ({ navigation, route }) => {
  const [event, setEvent] = useState(null);
  const { eventId } = route.params;

  const getEventDetails = async () => {
    try {
      const docRef = doc(FirebaseDB, "Events", eventId);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        setEvent({
          id: docSnap.id,
          ...docSnap.data()
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const toggleFavorite = async () => {
    try {
      const docRef = doc(FirebaseDB, "Events", eventId);
      const newFavoriteStatus = !event.isFavorite;
      await updateDoc(docRef, {
        isFavorite: !event.isFavorite
      });
      setEvent({
        ...event,
        isFavorite: !event.isFavorite
      });
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getEventDetails();
  }, [eventId]);

  if (!event) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView bounces={false}>
        <View style={styles.imageContainer}>
          <Image 
            source={{ uri: event.imageUrl }} 
            style={styles.coverImage} 
          />
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Image 
              source={require('../assets/arrow-left.png')}
              style={[styles.iconSmall, { tintColor: 'white' }]}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.contentContainer}>
          <View style={styles.header}>
            <Text style={styles.title}>{event.title}</Text>
            <TouchableOpacity 
              style={styles.favoriteButton}
              onPress={toggleFavorite}
            >
              <Image 
                source={event.isFavorite ? require('../assets/heart-filled.png') : require('../assets/heart.png')} 
                style={[
                  styles.heartIcon,
                  { tintColor: event.isFavorite ? "#e74c3c" : "#666" }
                ]}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.infoContainer}>
            <View style={styles.infoRow}>
              <Image 
                source={require('../assets/calendar.png')}
                style={[styles.iconSmall, { tintColor: '#666' }]}
              />
              <Text style={styles.infoText}>
                {new Date(event.date.seconds * 1000).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Image 
                source={require('../assets/map-marker.png')}
                style={[styles.iconSmall, { tintColor: '#666' }]}
              />
              <Text style={styles.infoText}>{event.location}</Text>
            </View>

            <View style={styles.infoRow}>
              <Image 
                source={require('../assets/tag.png')}
                style={[styles.iconSmall, { tintColor: '#666' }]}
              />
              <Text style={styles.infoText}>{event.category}</Text>
            </View>

            <View style={styles.infoRow}>
              <Image 
                source={require('../assets/dollar.png')}
                style={[styles.iconSmall, { tintColor: '#666' }]}
              />
              <Text style={styles.infoText}>${event.price}</Text>
            </View>
          </View>

          <View style={styles.descriptionContainer}>
            <Text style={styles.descriptionTitle}>About Event</Text>
            <Text style={styles.description}>{event.description}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
  },
  imageContainer: {
    position: 'relative',
    height: 300,
  },
  coverImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  backButton: {
    position: 'absolute',
    top: 16,
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentContainer: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    flex: 1,
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginRight: 16,
  },
  favoriteButton: {
    padding: 8,
  },
  infoContainer: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 16,
    color: '#444',
    marginLeft: 12,
  },
  descriptionContainer: {
    marginBottom: 24,
  },
  descriptionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#444',
  },
  heartIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  iconSmall: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
  },
});

export default EventDetailScreen;
