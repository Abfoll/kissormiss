import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Animated,
  Dimensions,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/client';
import Ionicons from 'react-native-vector-icons/Ionicons';

const { width, height } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const [users, setUsers] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const position = useRef(new Animated.ValueXY()).current;
  const [isSwiping, setIsSwiping] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await api.get('/users');
      setUsers(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching users:', error);
      setLoading(false);
    }
  };

  const handleKiss = async () => {
    if (isSwiping || currentIndex >= users.length) return;
    setIsSwiping(true);

    try {
      const response = await api.post('/matches/kiss', {
        userId: users[currentIndex]._id,
      });

      if (response.data.match) {
        Alert.alert(
          'It\'s a Match! 🎉',
          'You and this person liked each other!',
          [
            { text: 'Keep Swiping', style: 'cancel' },
            { text: 'Chat Now', onPress: () => navigation.navigate('Matches') },
          ]
        );
      }

      nextUser();
    } catch (error) {
      console.error('Error:', error);
      setIsSwiping(false);
    }
  };

  const handleMiss = async () => {
    if (isSwiping || currentIndex >= users.length) return;
    setIsSwiping(true);

    try {
      await api.post('/matches/miss', {
        userId: users[currentIndex]._id,
      });
      nextUser();
    } catch (error) {
      console.error('Error:', error);
      setIsSwiping(false);
    }
  };

  const nextUser = () => {
    setCurrentIndex(currentIndex + 1);
    position.setValue({ x: 0, y: 0 });
    setIsSwiping(false);
  };

  const renderCard = () => {
    if (loading) {
      return (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#e94560" />
        </View>
      );
    }

    if (currentIndex >= users.length) {
      return (
        <View style={styles.centered}>
          <Text style={styles.noMoreText}>No more users to show</Text>
          <TouchableOpacity
            style={styles.refreshButton}
            onPress={fetchUsers}
          >
            <Text style={styles.refreshButtonText}>Refresh</Text>
          </TouchableOpacity>
        </View>
      );
    }

    const user = users[currentIndex];
    const mainPhoto = user.photos?.find(p => p.isMain) || user.photos?.[0];

    return (
      <Animated.View style={[styles.card, position.getLayout()]}>
        {mainPhoto ? (
          <Image
            source={{ uri: mainPhoto.url }}
            style={styles.cardImage}
          />
        ) : (
          <View style={styles.noPhotoPlaceholder}>
            <Ionicons name="person" size={80} color="#fff" />
          </View>
        )}
        <View style={styles.cardInfo}>
          <Text style={styles.cardName}>
            {user.name}, {user.age}
          </Text>
          <Text style={styles.cardBio}>{user.bio || 'No bio yet'}</Text>
        </View>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Kiss or Miss</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <Ionicons name="person-circle" size={40} color="#e94560" />
        </TouchableOpacity>
      </View>

      <View style={styles.cardContainer}>
        {renderCard()}
      </View>

      {currentIndex < users.length && !loading && (
        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={[styles.button, styles.missButton]}
            onPress={handleMiss}
          >
            <Ionicons name="close" size={40} color="#ff6b6b" />
            <Text style={styles.buttonLabel}>MISS</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.kissButton]}
            onPress={handleKiss}
          >
            <Ionicons name="heart" size={40} color="#e94560" />
            <Text style={styles.buttonLabel}>KISS</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: '#1a1a2e',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e94560',
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  card: {
    width: width - 40,
    height: height * 0.65,
    borderRadius: 20,
    backgroundColor: '#2a2a4a',
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  cardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  noPhotoPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2a2a4a',
  },
  cardInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  cardName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  cardBio: {
    fontSize: 16,
    color: '#ddd',
    marginTop: 5,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#2a2a4a',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  missButton: {
    borderWidth: 2,
    borderColor: '#ff6b6b',
  },
  kissButton: {
    borderWidth: 2,
    borderColor: '#e94560',
  },
  buttonLabel: {
    color: '#fff',
    fontSize: 12,
    marginTop: 5,
    fontWeight: 'bold',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noMoreText: {
    color: '#fff',
    fontSize: 20,
    textAlign: 'center',
  },
  refreshButton: {
    marginTop: 20,
    backgroundColor: '#e94560',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
  },
  refreshButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HomeScreen;