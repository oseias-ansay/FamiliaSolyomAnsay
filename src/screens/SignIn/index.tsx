import { useState } from 'react';
import { Alert, Text } from 'react-native';
import { Container, Title, Background, Overlay, Logo, Subtitle, Espaco } from "./styles";
import { Controller, useForm } from "react-hook-form";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from '../../hooks/useAuth';
import { AuthNavigatorRoutesProps } from '../../routes/auth.routes';

import { Input } from "../../components/Input";
import { Button } from "../../components/Button/Index";

const bgImage = require("../../assets/background.jpg");

type FormData = {
  email: string;
  password: string;
};

export function SignIn() {
  const navigation = useNavigation<AuthNavigatorRoutesProps>();
  const { control, handleSubmit, formState: { errors } } = useForm<FormData>();
  const { signIn } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data: FormData) => {
    try {
      setIsLoading(true);
      await signIn(data.email, data.password);
      // Não precisa navegar manualmente - o Routes detecta o user automaticamente
    } catch (error: any) {
      Alert.alert('Erro ao entrar', 'Email ou senha inválidos. Tente novamente.');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = () => {
    navigation.navigate('signUp');
  };

  return (
    <Background source={bgImage} resizeMode="cover">
      <Overlay>
        <Container>
          <Logo>Álbum de Família</Logo>
          <Title>Familia Solyom Ansay</Title>
          <Subtitle>Faça seu login</Subtitle>
          <Espaco />

          <Controller
            control={control}
            name="email"
            rules={{
              required: 'Insira o seu e-mail',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'E-mail inválido'
              }
            }}
            render={({ field: { onChange, value } }) => (
              <Input
                placeholder="Email"
                onChangeText={onChange}
                value={value}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            )}
          />
          {errors.email && <Text style={{ color: 'red' }}>{errors.email.message}</Text>}

          <Controller
            control={control}
            name="password"
            rules={{
              required: 'Insira sua senha',
              minLength: {
                value: 6,
                message: 'A senha deve ter no mínimo 6 caracteres'
              }
            }}
            render={({ field: { onChange, value } }) => (
              <Input
                placeholder="Senha"
                secureTextEntry
                onChangeText={onChange}
                value={value}
              />
            )}
          />
          {errors.password && <Text style={{ color: 'red' }}>{errors.password.message}</Text>}

          <Espaco />
          <Button 
            title={isLoading ? "Entrando..." : "Entrar"} 
            onPress={handleSubmit(onSubmit)}
            disabled={isLoading}
          />
          <Button 
            title="Criar a sua conta" 
            onPress={handleSignUp}
          />

        </Container>
      </Overlay>
    </Background>
  );
}