import { useState } from 'react';
import { Alert, Text } from 'react-native';
import { Container, Title, Background, Overlay, Logo, Subtitle, Espaco } from "../SignIn/styles";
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
  confirmPassword: string;
};

export function SignUp() {
  const navigation = useNavigation<AuthNavigatorRoutesProps>();
  const { control, handleSubmit, watch, formState: { errors } } = useForm<FormData>();
  const { signUp } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const password = watch('password');

  const onSubmit = async (data: FormData) => {
    try {
      setIsLoading(true);
      await signUp(data.email, data.password);
      Alert.alert('Sucesso', 'Conta criada com sucesso!');
      // Automaticamente será redirecionado para o app
    } catch (error: any) {
      let errorMessage = 'Erro ao criar conta. Tente novamente.';
      
      // Tratamento de erros do Firebase
      if (error.code === 'auth/email-already-in-use') {
        errorMessage = 'Este e-mail já está em uso.';
      } else if (error.code === 'auth/weak-password') {
        errorMessage = 'A senha é muito fraca. Use no mínimo 6 caracteres.';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'E-mail inválido.';
      }
      
      Alert.alert('Erro ao criar conta', errorMessage);
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToSignIn = () => {
    navigation.navigate('signIn');
  };

  return (
    <Background source={bgImage} resizeMode="cover">
      <Overlay>
        <Container>
          <Logo>Álbum de Família</Logo>
          <Title>Familia Solyom Ansay</Title>
          <Subtitle>Criar nova conta</Subtitle>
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

          <Controller
            control={control}
            name="confirmPassword"
            rules={{
              required: 'Confirme sua senha',
              validate: (value) => value === password || 'As senhas não coincidem'
            }}
            render={({ field: { onChange, value } }) => (
              <Input
                placeholder="Confirmar senha"
                secureTextEntry
                onChangeText={onChange}
                value={value}
              />
            )}
          />
          {errors.confirmPassword && <Text style={{ color: 'red' }}>{errors.confirmPassword.message}</Text>}

          <Espaco />
          <Button 
            title={isLoading ? "Criando conta..." : "Criar conta"} 
            onPress={handleSubmit(onSubmit)}
            disabled={isLoading}
          />
          <Button 
            title="Voltar para login" 
            onPress={handleBackToSignIn}
          />

        </Container>
      </Overlay>
    </Background>
  );
}