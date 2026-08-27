import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/Main/HomeScreen';
import ProfileScreen from '../screens/Main/ProfileScreen';
import MatchesScreen from '../screens/Main/MatchesScreen';

const Tabs = createBottomTabNavigator();
export default function MainTab() { return <Tabs.Navigator><Tabs.Screen name="Discover" component={HomeScreen} /><Tabs.Screen name="Matches" component={MatchesScreen} /><Tabs.Screen name="Profile" component={ProfileScreen} /></Tabs.Navigator>; }