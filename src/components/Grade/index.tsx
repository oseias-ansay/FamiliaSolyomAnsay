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
                    title="viagens" 
                    imageSource={require('../../assets/viagens.jpg')}
                    onPress={() => navigation.navigate('viagens')}
                />
                <Cards 
                    title="ensaios" 
                    imageSource={require('../../assets/ensaios.jpg')}
                    onPress={() => navigation.navigate('ensaios')}
                />
                <Cards 
                    title="eventos" 
                    imageSource={require('../../assets/eventos.jpg')}
                    onPress={() => navigation.navigate('eventos')}
                />
                <Cards 
                    title="estudos" 
                    imageSource={require('../../assets/estudos.jpg')}
                    onPress={() => navigation.navigate('historias')}
                />    
            </ScrollView>
        </Container>    
    );
}