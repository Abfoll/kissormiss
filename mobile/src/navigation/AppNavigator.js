import { NavigationContainer } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import AuthStack from './AuthStack';
import MainTab from './MainTab';

export default function AppNavigator() { const { token } = useAuth(); return <NavigationContainer>{token ? <MainTab /> : <AuthStack />}</NavigationContainer>; }