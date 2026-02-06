# Álbum da Família Solyom Ansay

Uma aplicação web para gerenciar o álbum de fotos da família, com sistema de login e cadastro de usuários.

## Funcionalidades

- **Cadastro de Usuários**: Página de registro onde novos membros da família podem criar uma conta
- **Login**: Sistema de autenticação para acessar o álbum
- **Galeria de Fotos**: Visualização de todas as fotos da família
- **Upload de Fotos**: Membros podem adicionar novas fotos ao álbum
- **Gerenciamento**: Usuários podem excluir suas próprias fotos

## Como Usar

1. Abra o arquivo `index.html` em seu navegador
2. Se você não tem uma conta, clique em "Cadastre-se aqui" para criar uma
3. Após o cadastro, faça login com seu email e senha
4. Na página do álbum, você pode:
   - Adicionar novas fotos informando título, descrição e URL da imagem
   - Visualizar todas as fotos da família
   - Excluir suas próprias fotos

## Estrutura do Projeto

- `index.html` - Página de login
- `cadastro.html` - Página de cadastro de usuários
- `album.html` - Página principal do álbum de fotos
- `styles.css` - Estilos da aplicação
- `auth.js` - Lógica de autenticação (login e cadastro)
- `album.js` - Lógica do álbum de fotos

## Tecnologias Utilizadas

- HTML5
- CSS3
- JavaScript (ES6+)
- LocalStorage para armazenamento de dados

## Notas

- Os dados são armazenados localmente no navegador usando LocalStorage
- Para uma aplicação de produção, seria necessário um backend com banco de dados e autenticação segura
- As senhas são armazenadas em texto plano no LocalStorage (apenas para demonstração)