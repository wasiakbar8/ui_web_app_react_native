import { useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import * as Animatable from 'react-native-animatable';

export default function SplashScreen() {
  const router = useRouter();
  const logoRef = useRef(null); // ✅ No types needed in JSX

  useEffect(() => {
    const timeout = setTimeout(() => {
      // Fade out then navigate
      logoRef.current?.fadeOut(500).then(() => {
        router.replace('./screens/Login'); // Make sure you have app/screens/Login.jsx
      });
    }, 2000); // 2 seconds before fade out

    return () => clearTimeout(timeout);
  }, []);

  return (
    <View style={styles.container}>
      <Animatable.Image
        ref={logoRef}
        animation="bounceIn"
        duration={1500}
        source={require('../assets/images/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 200,
    height: 200,
  },
});
