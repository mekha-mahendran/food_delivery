import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ToastBanner } from './src/components/AnimatedUI';
import { DishDetailModal } from './src/components/DishDetailModal';
import { LocationModal } from './src/components/LocationModal';
import {
  BottomNavigationBar,
  FloatingCartBar,
  TopNavigationBar,
} from './src/components/NavigationBar';
import { AppProvider, useApp } from './src/context/AppContext';
import { CartScreen } from './src/screens/CartScreen';
import { CheckoutScreen } from './src/screens/CheckoutScreen';
import { ExploreScreen } from './src/screens/ExploreScreen';
import { FavouritesScreen } from './src/screens/FavouritesScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { OffersScreen } from './src/screens/OffersScreen';
import { OrdersScreen } from './src/screens/OrdersScreen';
import { OrderTrackingScreen } from './src/screens/OrderTrackingScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { RestaurantDetailScreen } from './src/screens/RestaurantDetailScreen';
import { COLORS } from './src/theme/theme';

const AppShell: React.FC = () => {
  const { screen, toastMessage } = useApp();

  const renderScreen = () => {
    switch (screen.name) {
      case 'Main':
        switch (screen.tab) {
          case 'Home':
            return <HomeScreen />;
          case 'Explore':
            return <ExploreScreen />;
          case 'Favourites':
            return <FavouritesScreen />;
          case 'Orders':
            return <OrdersScreen />;
          case 'Profile':
            return <ProfileScreen />;
        }
        break;
      case 'RestaurantDetail':
        return <RestaurantDetailScreen restaurantId={screen.restaurantId} />;
      case 'Cart':
        return <CartScreen />;
      case 'Checkout':
        return <CheckoutScreen />;
      case 'OrderTracking':
        return <OrderTrackingScreen orderId={screen.orderId} />;
      case 'Offers':
        return <OffersScreen />;
    }
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />
      <TopNavigationBar />
      <View style={styles.stage}>{renderScreen()}</View>
      <FloatingCartBar />
      <BottomNavigationBar />
      <DishDetailModal />
      <LocationModal />
      <ToastBanner message={toastMessage} />
    </View>
  );
};

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  stage: {
    flex: 1,
  },
});

export default App;
