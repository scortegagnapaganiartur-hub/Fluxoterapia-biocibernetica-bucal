# Biocibernética Bucal (Biociber)

## Visão geral
PWA separado do app do consultório (Consult.rio) — leituras de biocibernética bucal, roteiros de fluxoterapia e harmonização pelos Sete Raios. Usado pelo terapeuta nos atendimentos e para estudo pessoal. Mobile-first, instalável na tela inicial.

## Stack
- React + Vite, PWA via `vite-plugin-pwa`
- Sem backend: dados só no aparelho (localStorage, chave `biociber:v1`), com backup/restauração em arquivo JSON
- Deploy: Vercel (projeto `biociber`, link https://biociber.vercel.app)

## Estrutura
- `src/data/baseConhecimento.js` — quadrantes, 32 dentes, elementos, condições, sintomas, Sete Raios
- `src/lib/motor.js` — motor de regras determinístico (perguntas e roteiro), funciona offline
- `src/pages/Leitura.jsx` — fluxo em 3 etapas (corpo e dentes → perguntas → roteiro)

## Regras não negociáveis
- Nunca chamar o resultado de "diagnóstico" — sempre "leitura" ou "roteiro"
- Aviso fixo de prática complementar na tela e no PDF
- Não recomendar procedimento odontológico (canal, extração etc.); só encaminhar ao dentista/médico
- Sem integração com o Consult.rio nem com o prontuário clínico
- Mobile-first: validar em viewport de celular antes de considerar uma tela pronta
