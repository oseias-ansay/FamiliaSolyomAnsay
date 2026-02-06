import { Container, Title,Background, Overlay, Logo, Subtitle, Espaco,} from "./styles";
import { Controller, useForm } from "react-hook-form";
import { useNavigation } from "@react-navigation/native";  

import { Input } from "../../components/Input";
import { Button } from "../../components/Button/Index";


const bgImage = require("../../assets/background.jpg"); 


export function SignIn() {
    const navigation = useNavigation();
    const { control, handleSubmit } = useForm();

    const onSubmit = (data: any) => {

  return (
   <Background source={bgImage} resizeMode="cover"> 
    <Overlay>
    <Container>   
        <Logo>Fábrica de Memórias</Logo>
        <Title>Familia Solyom Ansay</Title>
        <Subtitle>Faça seu login</Subtitle>
        <Espaco />
        <Controller 
        control={control}
        name="username"
        rules={{
          required:'Insira o seu primeiro nome'
        }}
        render={({field:{onChange,value}})=>(
        <Input
         placeholder="Nome de usuário" 
         onChangeText={onChange}
         value={value}
         />
        )}
        />
        <Controller 
        control={control}
        name="email" 
        rules={{
          required:'Insira o seu e-mail',
          pattern:{
            value:/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
            message:'E-mail inválido'
          }     
        }}
        render={({field:{onChange,value}})=>(
        <Input
         placeholder="Email" 
         onChangeText={onChange}
         value={value}
         />
        )}
        />
      
        <Controller 
        control={control}
        name="password"
        render={({field:{onChange,value}})=>(
        <Input
         placeholder="Senha" 
         secureTextEntry 
         onChangeText={onChange} 
         value={value} />
        )}
        />

       <Espaco />
       <Button title="Entrar" />
       <Button title="Criar a sua conta"  /> 
    
    </Container>
    </Overlay>
    </Background>
  );
}
}