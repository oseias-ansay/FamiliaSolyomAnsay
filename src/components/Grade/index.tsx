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
                horizontally scrollable
                <Cards title ="viagens" onPress={() => navigation.navigate('viagens')}/>
                <Cards title="ensaios" onPress={() => navigation.navigate('ensaios')}   />
                <Cards title="eventos" onPress={() => navigation.navigate('eventos')}   />
                <Cards title="estudos" onPress={() => navigation.navigate('historias')}/>    
            </ScrollView>
        </Container>    
    );
}