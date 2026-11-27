# Plano de Treino

Ficha de treino com contas de usuário: cada pessoa entra com e-mail e senha e vê o próprio treino, cargas, progresso e dieta, de qualquer aparelho.

**Acesse:** https://treino-gh.github.io/Plano-de-Treino/

## Assistente de treino
Depois de criar a conta (com confirmação de senha), um assistente em formato de chat pergunta sexo, idade, altura, peso, meta, experiência, dias por semana, local (academia ou casa) e limitações (joelho, lombar, ombro). Com isso ele calcula o IMC e as metas de calorias e proteína e monta o treino por regras: divisão por número de dias, séries e repetições por objetivo e nível, cardio pra quem quer emagrecer, troca de exercícios de impacto pra quem tem obesidade ou dor. Dá pra refazer pelo Perfil.

## Telas
- **Hoje**: treino do dia com botão de começar, anel da semana, sequência, peso, volume semanal, recordes recentes e dica do dia.
- **Treino**: semana em "anilhas", imagem de execução, músculos trabalhados, registro série por série (carga e repetições, ✓ inicia o descanso e a última série salva o exercício), recorde pessoal e 1RM estimado, cronômetro de descanso automático e editor de treino (trocar, adicionar, remover e reordenar exercícios; escolher dias de descanso).
- **Progresso**: peso corporal, ritmo semanal comparado ao objetivo, frequência, sequência de semanas batendo a meta, volume por semana, evolução da carga por exercício e status (progredindo, subir carga, travado).
- **Dieta**: metas de calorias e proteína calculadas pelo perfil (Mifflin-St Jeor + nível de atividade + objetivo), opções por refeição e porcentagem de porção pra cada pessoa.
- **Dicas** e **Perfil** (dados pessoais, conta, backup).

Funciona como app instalável (PWA): no celular, "Adicionar à tela inicial".

## Tecnologias
HTML, CSS e JavaScript puros, hospedado no GitHub Pages. Login e banco de dados no [Supabase](https://supabase.com) (PostgreSQL com Row Level Security: cada usuário só acessa os próprios dados). Sem `supabaseUrl` em `config.js`, o site funciona sem login, salvando no navegador.

## Configurar o Supabase
1. Crie um projeto grátis em supabase.com.
2. No **SQL Editor**, rode o arquivo `schema.sql`.
3. Em **Authentication > URL Configuration**, coloque `https://treino-gh.github.io/Plano-de-Treino/` em **Site URL** e em **Redirect URLs**.
4. Em **Project Settings > API**, copie a **Project URL** e a **anon public key** para o `config.js`.
