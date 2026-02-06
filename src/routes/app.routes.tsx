import {createNativeStackNavigator,NativeStackNavigationProp} from '@react-navigation/native-stack';
import { Home } from '../screens/Home';


type AppRoutes = {
    home: undefined;
    ensaios: undefined;
    eventos: undefined;
    viagens: undefined;
    historias: undefined;
}

export type AppNavigatorRoutesProps = NativeStackNavigationProp<AppRoutes>;

const {Navigator, Screen} = createNativeStackNavigator();

export function AppRoutes() {
  return (
    <Navigator screenOptions={{headerShown: false}}>
        <Screen name="home" component={Home} />
   
    </Navigator>
  );
}
