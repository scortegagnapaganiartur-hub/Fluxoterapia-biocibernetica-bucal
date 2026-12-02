# Biocibernética Bucal (Biociber)

## Visão geral
PWA separado do app do consultório (Consult.rio) — leituras de biocibernética bucal, roteiros de fluxoterapia e harmonização pelos Sete Raios. Usado pelo terapeuta nos atendimentos e para estudo pessoal. Mobile-first, instalável na tela inicial.

## Stack
- React + Vite, PWA via `vite-plugin-pwa`
- Dados no aparelho (localStorage `biociber:v1` + fotos no IndexedDB), com backup em arquivo JSON
- Nuvem opcional: Supabase PRÓPRIO do Biociber (nunca o do Consult.rio), ativado pelas variáveis `VITE_BIOCIBER_SUPABASE_URL` e `VITE_BIOCIBER_SUPABASE_ANON_KEY`. Tabela `biociber_estado` com RLS por usuário e bucket privado `biociber-fotos` (`supabase/biociber.sql`). Junção item a item pelo `atualizado_em`, exclusões em `removidos`.
- Deploy: Vercel (projeto `biociber`, link https://biociber.vercel.app)

## Estrutura
- `src/data/baseConhecimento.js` — quadrantes, 32 dentes, elementos, condições, sintomas, Sete Raios
- `src/lib/motor.js` — motor de regras determinístico (perguntas e roteiro), funciona offline
- `src/pages/Leitura.jsx` — fluxo em 3 etapas (corpo e dentes → perguntas → roteiro)
- `src/pages/Retornos.jsx` — sessões de retorno, gráfico, fotos (IndexedDB via `src/lib/fotos.js`)
- `src/data/dentesDetalhe.js` — ficha por dente (11–26 do terapeuta; 26-perguntas a 48 rascunho para revisão)
- `src/lib/personalizacao.js` — textos editados pelo terapeuta aplicados por cima da base

## Regras não negociáveis
- Nunca chamar o resultado de "diagnóstico" — sempre "leitura" ou "roteiro"
- Aviso fixo de prática complementar na tela e no PDF
- Não recomendar procedimento odontológico (canal, extração etc.); só encaminhar ao dentista/médico
- Sem integração com o Consult.rio nem com o prontuário clínico
- Mobile-first: validar em viewport de celular antes de considerar uma tela pronta
