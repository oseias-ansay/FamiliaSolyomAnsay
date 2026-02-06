import {createNativeStackNavigator,NativeStackNavigationProp} from '@react-navigation/native-stack';
import { Home } from '../screens/Home';
import { Ensaios } from '../screens/Ensaios';
import { Eventos } from '../screens/Eventos';
import { Viagens } from '../screens/Viagens';
import { Historias } from '../screens/Historias';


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
      <Screen name="ensaios" component={Ensaios} />
      <Screen name="eventos" component={Eventos} />
      <Screen name="viagens" component={Viagens} />
      <Screen name="historias" component={Historias} />
    </Navigator>
  );
}
