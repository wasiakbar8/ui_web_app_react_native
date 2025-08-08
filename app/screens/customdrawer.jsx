import { Ionicons } from '@expo/vector-icons';
import { Animated, Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

// Utility function to scale font sizes based on screen width
const scaleFont = (size) => {
  const baseWidth = 375; 
  return size * (width / baseWidth);
};

const CustomDrawer = ({ isOpen, onClose, drawerAnimation }) => {
  const translateX = drawerAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [width, width * 0.3], // Slide in from right (70% width)
  });

  return (
    <>
      {isOpen && (
        <TouchableOpacity style={styles.overlay} onPress={onClose}>
          <Animated.View
            style={[
              styles.drawer,
              {
                transform: [{ translateX }],
              },
            ]}
          >
            <View style={styles.drawerHeader}>
              <Text style={styles.drawerTitle}>Menu</Text>
              <TouchableOpacity onPress={onClose}>
                <Ionicons name="close" size={scaleFont(24)} color="#1a1a1a" />
              </TouchableOpacity>
            </View>
            <View style={styles.drawerContent}>
              <TouchableOpacity style={styles.drawerItem} onPress={onClose}>
                <Ionicons name="home-outline" size={scaleFont(20)} color="#1a1a1a" />
                <Text style={styles.drawerItemText}>Home</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.drawerItem} onPress={onClose}>
                <Ionicons name="information-circle-outline" size={scaleFont(20)} color="#1a1a1a" />
                <Text style={styles.drawerItemText}>About Us</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.drawerItem} onPress={onClose}>
                <Ionicons name="construct-outline" size={scaleFont(20)} color="#1a1a1a" />
                <Text style={styles.drawerItemText}>Services</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.drawerItem} onPress={onClose}>
                <Ionicons name="call-outline" size={scaleFont(20)} color="#1a1a1a" />
                <Text style={styles.drawerItemText}>Contact</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.drawerItem} onPress={onClose}>
                <Ionicons name="person-add-outline" size={scaleFont(20)} color="#1a1a1a" />
                <Text style={styles.drawerItemText}>Register Worker</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </TouchableOpacity>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent overlay
    zIndex: 100,
  },
  drawer: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: width * 0.7, // Drawer takes 70% of screen width
    height: '100%',
    backgroundColor: '#f0cf40ff',
    padding: width * 0.05,
    shadowColor: '#000',
    shadowOffset: { width: -2, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  drawerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: height * 0.02,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    marginBottom: height * 0.02,
  },
  drawerTitle: {
    fontSize: scaleFont(20),
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  drawerContent: {
    flex: 1,
    gap: height * 0.015,
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: height * 0.015,
    gap: width * 0.03,
  },
  drawerItemText: {
    fontSize: scaleFont(16),
    color: '#1a1a1a',
    fontWeight: '500',
  },
});

export default CustomDrawer;