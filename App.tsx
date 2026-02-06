import { ThemeProvider } from 'styled-components/native';
import { useFonts,Roboto_400Regular,Roboto_700Bold } from '@expo-google-fonts/roboto';
import { Loading } from './src/components/Loading';
import { theme } from './src/theme';
import { Home } from './src/screens/Home';
import { SignIn } from './src/screens/SignIn';
import { SignUp } from './src/screens/SignUp';
import { Routes } from './src/routes';

export default function App() {

  const [fontsLoaded] = useFonts({
    Roboto_400Regular,
    Roboto_700Bold
  });

  if(!fontsLoaded){
    return <Loading />;
  }
  return (    
  <ThemeProvider theme={theme}> 
    {fontsLoaded?<Routes/>:<Loading />}
  </ThemeProvider>
  );
}

