import { ScrollView } from "react-native";
import { Container } from "./styles";   
import { Cards } from "../Cards";
import { useNavigation } from "@react-navigation/native";
import { AppNavigatorRoutesProps } from "../../routes/app.routes";

export function Grade() {
    const navigation = useNavigation<AppNavigatorRoutesProps>();
    
    return (    
        <Container> 
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <Cards 
                    title="" 
                    imageSource={require('../../assets//Ensaios.jpg')}
                    onPress={() => navigation.navigate('viagens')}
                />
                <Cards 
                    title="" 
                    imageSource={require('../../assets/FotoEventos.jpeg')}
                    onPress={() => navigation.navigate('ensaios')}
                />
                <Cards 
                    title="" 
                    imageSource={require('../../assets/FotoEnsaios.jpeg')}
                    onPress={() => navigation.navigate('eventos')}
                />
                <Cards 
                    title="" 
                    imageSource={require('../../assets/Ensaios.jpg')}
                    onPress={() => navigation.navigate('historias')}
                />    
            </ScrollView>
        </Container>    
    );
}