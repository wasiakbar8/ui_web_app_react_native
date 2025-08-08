import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Dimensions,
  ImageBackground,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const scaleFont = (size) => {
  const baseWidth = 375;
  return size * (width / baseWidth);
};

const HomeServicesScreen = () => {
  const [drawerVisible, setDrawerVisible] = useState(false);
  const isMobile = width <= 768;

  const services = [
    { icon: 'construct', title: 'Plumbing', description: 'Professional plumbing repairs and installations' },
    { icon: 'brush', title: 'Cleaning', description: 'Licensed cleaners for all your needs' },
    { icon: 'hammer', title: 'Carpentry', description: 'Complete home makeover services' },
    { icon: 'flash', title: 'Electrical', description: 'Interior and exterior electrical experts' },
    { icon: 'color-fill', title: 'Painting', description: 'Deep cleaning and maintenance services' },
    { icon: 'leaf', title: 'Landscaping', description: 'Beautiful outdoor spaces and gardens' },
    { icon: 'build', title: 'Renovation', description: 'Full house or room renovations with experts' },
    { icon: 'water', title: 'Pool Services', description: 'Regular pool cleaning and maintenance' },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      rating: 5,
      text: "Excellent service! The plumber arrived on time and fixed our issue quickly.",
      service: "Plumbing",
    },
    {
      name: "Mike Davis",
      rating: 5,
      text: "Professional painters transformed our home. Highly recommended!",
      service: "Painting",
    },
    {
      name: "Lisa Chen",
      rating: 5,
      text: "Great electrical work. Clean, efficient, and reasonably priced.",
      service: "Electrical",
    },
  ];

  const renderStars = (rating) => {
    return Array.from({ length: rating }, (_, index) => (
      <Ionicons key={index} name="star" size={scaleFont(16)} color="#FFD700" />
    ));
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} scrollEnabled={!drawerVisible}>
        {/* NAVBAR */}
        <View style={styles.navbar}>
          <Text style={styles.navbarTitle}>Home Services</Text>
          {isMobile ? (
            <TouchableOpacity
              onPress={() => {
                console.log('Hamburger clicked, setting drawerVisible to', !drawerVisible);
                setDrawerVisible(true);
              }}
              accessible={true}
              accessibilityLabel="Open navigation menu"
              accessibilityRole="button"
            >
              <Ionicons name="menu" size={28} color="white" />
            </TouchableOpacity>
          ) : (
            <View style={styles.navbarLinks}>
              {['Home', 'About', 'Services', 'Register Worker', 'Contact'].map((link, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.navLink}
                  accessible={true}
                  accessibilityLabel={`Navigate to ${link}`}
                >
                  <Text style={styles.navLinkText}>{link}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* MOBILE DRAWER */}
        {isMobile && (
          <Modal
            animationType="slide"
            transparent={true}
            visible={drawerVisible}
            onRequestClose={() => {
              console.log('Modal close requested');
              setDrawerVisible(false);
            }}
          >
            <Pressable
              style={styles.drawerOverlay}
              onPress={() => {
                console.log('Overlay pressed, closing drawer');
                setDrawerVisible(false);
              }}
              accessible={true}
              accessibilityLabel="Close navigation menu"
            />
            <SafeAreaView style={styles.drawerContainer}>
              <TouchableOpacity
                onPress={() => {
                  console.log('Close button pressed');
                  setDrawerVisible(false);
                }}
                style={styles.closeButton}
                accessible={true}
                accessibilityLabel="Close navigation menu"
              >
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
              {['Home', 'About', 'Services', 'Register Worker', 'Contact'].map((link, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.drawerItem}
                  onPress={() => {
                    console.log(`Navigating to ${link}`);
                    setDrawerVisible(false);
                  }}
                  accessible={true}
                  accessibilityLabel={`Navigate to ${link}`}
                  accessibilityRole="button"
                >
                  <Text style={styles.drawerText}>{link}</Text>
                </TouchableOpacity>
              ))}
            </SafeAreaView>
          </Modal>
        )}

        {/* HERO SECTION */}
        <ImageBackground
          source={{ uri: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1000&q=80' }}
          style={styles.heroSection}
          resizeMode="cover"
        >
          <View style={styles.heroOverlay} />
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>
              We provide the best{"\n"}
              <Text style={styles.heroHighlight}>Home Services</Text>
            </Text>
            <Text style={styles.heroSubtitle}>
              "Connecting You with Trusted Local Experts"
            </Text>
            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.aboutButton}>
                <Text style={styles.aboutButtonText}>About us</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.exploreButton}>
                <Text style={styles.exploreButtonText}>Explore</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ImageBackground>

        {/* SERVICES */}
        <View style={styles.servicesSection}>
          <Text style={styles.sectionTitle}>Our Services</Text>
          <Text style={styles.sectionSubtitle}>
            Professional home services delivered by verified local experts
          </Text>
          <View style={styles.servicesGrid}>
            {services.map((service, index) => (
              <View key={index} style={[styles.serviceCard, { width: isMobile ? '85%' : (width - 96) / 4 }]}>
                <Ionicons name={service.icon} size={scaleFont(40)} color="#FFA500" />
                <Text style={styles.serviceTitle}>{service.title}</Text>
                <Text style={styles.serviceDescription}>{service.description}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* TESTIMONIALS */}
        <View style={styles.testimonialsSection}>
          <Text style={styles.sectionTitle}>What Our Customers Say</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.testimonialRow}>
              {testimonials.map((item, index) => (
                <View key={index} style={styles.testimonialCard}>
                  <View style={styles.testimonialHeader}>
                    <View>
                      <Text style={styles.testimonialName}>{item.name}</Text>
                      <Text style={styles.testimonialService}>{item.service}</Text>
                    </View>
                    <View style={styles.ratingContainer}>{renderStars(item.rating)}</View>
                  </View>
                  <Text style={styles.testimonialText}>"{item.text}"</Text>
                </View>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerTitle}>Contact Us</Text>
          <Text style={styles.footerText}>Phone: +92 (318) 644-4766</Text>
          <Text style={styles.footerText}>Email: info@homeservices.com</Text>
          <Text style={styles.footerText}>Location: Okara, Pakistan</Text>
          <Text style={styles.footerCopy}>© 2025 Home Services</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  navbar: {
    backgroundColor: '#1a1a1a',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  navbarTitle: { color: 'white', fontSize: 22, fontWeight: 'bold' },
  navbarLinks: { flexDirection: 'row', flexWrap: 'wrap' },
  navLink: { marginLeft: 16 },
  navLinkText: { color: 'white', fontSize: 14 },

  drawerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  drawerContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: Math.min(width * 0.75, 250),
    height: '100%',
    backgroundColor: '#fff',
    padding: 20,
    zIndex: 1000,
  },
  drawerItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  drawerText: {
    fontSize: 16,
    color: '#333',
  },
  closeButton: {
    alignSelf: 'flex-end',
    padding: 10,
  },

  heroSection: { height: height * 0.6, justifyContent: 'center' },
  heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.5)' },
  heroContent: { alignItems: 'center', paddingHorizontal: 20 },
  heroTitle: { color: 'white', fontSize: 28, fontWeight: 'bold', textAlign: 'center' },
  heroHighlight: { color: '#FFA500' },
  heroSubtitle: { color: 'white', fontStyle: 'italic', marginTop: 10, marginBottom: 20 },
  buttonRow: { flexDirection: 'row', justifyContent: 'center' },
  aboutButton: { backgroundColor: '#FFA500', padding: 12, borderRadius: 8, marginRight: 12 },
  aboutButtonText: { color: 'white', fontWeight: 'bold' },
  exploreButton: { borderColor: 'white', borderWidth: 2, padding: 12, borderRadius: 8 },
  exploreButtonText: { color: 'white', fontWeight: 'bold' },

  servicesSection: { padding: 24, backgroundColor: '#f2f2f2' },
  sectionTitle: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 8 },
  sectionSubtitle: { textAlign: 'center', marginBottom: 24, color: '#666' },
  servicesGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  serviceCard: {
    backgroundColor: '#fff',
    margin: 12,
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 3,
  },
  serviceTitle: { fontSize: 16, fontWeight: 'bold', marginTop: 8 },
  serviceDescription: { fontSize: 13, textAlign: 'center', color: '#666', marginTop: 4 },

  testimonialsSection: { padding: 24 },
  testimonialRow: { flexDirection: 'row', paddingVertical: 12 },
  testimonialCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    marginRight: 16,
    width: 280,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
  },
  testimonialHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
    alignItems: 'center',
  },
  testimonialName: { fontWeight: 'bold', fontSize: 16 },
  testimonialService: { color: '#FFA500', fontSize: 12 },
  ratingContainer: { flexDirection: 'row' },
  testimonialText: { fontStyle: 'italic', fontSize: 14, color: '#444' },

  footer: { backgroundColor: '#1a1a1a', padding: 24, marginTop: 16, alignItems: 'center' },
  footerTitle: { color: 'white', fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  footerText: { color: '#ccc', fontSize: 14 },
  footerCopy: { color: '#aaa', marginTop: 16, fontSize: 12 },
});

export default HomeServicesScreen;