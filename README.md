# Matheus & Leticia • 12/09/2027

Site em português brasileiro com Next.js App Router, TypeScript, Tailwind CSS, Framer Motion e Lucide. Fontes locais via Fontsource. Arte floral gerada para este projeto e otimizada em WebP. Monograma em SVG.

## Desenvolvimento

Use Node.js 24 e npm. Na raiz do projeto execute

```sh
npm ci
npm run dev
```

Abra http://localhost:3000. Não são necessárias variáveis de ambiente. Para validar e servir a versão de produção, encerre o servidor de desenvolvimento e execute

```sh
npm run typecheck
npm run lint
npm run build
npm start
```

## Conteúdo

- lib/wedding.ts concentra domínio, história provisória, catálogo demonstrativo e início do dia em São Paulo (UTC−03). O contador para em zero. Para mudar a data, atualize também os textos de app/page.tsx e app/layout.tsx.
- app/globals.css define paleta, fontes e layout. components contém navegação, contador, monograma e cartões com diálogo nativo.
- public/qr.png (2700 × 2700) e public/qr.svg codificam apenas https://matheuseleticia2027.com.br/ com correção H e margem branca de quatro módulos. Para impressão prefira o SVG, mantenha a margem e teste uma prova física após ativar o domínio.

## Publicação

1. Revise o texto provisório e faça merge na main. No painel da Vercel escolha Add New → Project, conecte o GitHub e [importe o repositório](https://vercel.com/docs/getting-started-with-vercel/import).
2. Use a raiz do repositório, preset Next.js, Node 24, comandos padrão do npm e main para produção. Clique em Deploy e confira a URL gerada. As outras branches podem ser conferidas em Preview.
3. Em Settings → Domains [adicione o domínio](https://vercel.com/docs/domains/working-with-domains/add-a-domain) matheuseleticia2027.com.br. Se desejar, adicione www e redirecione para o domínio sem www.
4. Se o Registro.br hospeda seu DNS, entre no painel, selecione o domínio e abra DNS → Configurar zona DNS no modo avançado. Caso os servidores DNS sejam externos, edite a zona no provedor responsável.
5. Crie o registro A da raiz (nome vazio no Registro.br) com o IP indicado pela Vercel. Para www use o CNAME indicado para o projeto. Se a Vercel pedir verificação, copie também o TXT solicitado. Preserve registros de e-mail e remova apenas entradas web conflitantes.
6. Aguarde a propagação e a validação do certificado. Confira HTTPS, links, menu móvel, contagem e leitura do QR em aparelhos reais antes de distribuir os convites.

## Presentes e evolução

Valores em centavos. O catálogo e o progresso são fictícios. A seleção no navegador não cria pedidos, não persiste dados e não gera Pix.

Implemente GiftRepository no servidor com Supabase e políticas de acesso restritas. Substitua demo em app/page.tsx e configure a atualização dos totais após confirmação. Implemente PixGateway exclusivamente no servidor com Mercado Pago. Valide presente e valor, registre uma contribuição pendente e use uma chave de idempotência por pedido. Valide a assinatura do webhook e consulte o pagamento no provedor, conferindo referência, conta, moeda, valor e estado. Atualize o total em transação uma única vez por pagamento confirmado e trate estornos. Teste em sandbox antes de habilitar cobranças.

Guarde segredos em .env.local e nas variáveis privadas da Vercel, separados por ambiente. Nunca use NEXT_PUBLIC_ para credenciais privadas. Não publique dados de contribuintes.
## Administração e Supabase

Aplique supabase/migrations/202612220001_wedding.sql uma vez em um projeto dedicado. Desative cadastro público e convide os responsáveis pelo Auth. Após verificar a identidade e o e-mail confirmado, insira o UUID do usuário em public.wedding_admins pelo SQL Editor. Para revogar o acesso remova a linha correspondente.

Configure NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY em .env.local e na Vercel antes de fazer novo build. Use somente a chave publicável. Sem configuração, a página inicial mantém os exemplos e /admin fica inativo. Com configuração, somente presentes publicados aparecem no site. Cadastre-os antes de ativar a integração.

Em /admin use e-mail e senha. A sessão fica em memória e é encerrada ao recarregar. Presentes começam como rascunho. O Pix continua desligado.

## Lista de presentes

Aplique 202612220004_retire_rsvp.sql após a migração 002. A versão 003 foi descartada antes da publicação. O painel gerencia somente presentes. A página /presentes permite filtrar por categoria. A rota antiga redireciona para a lista e o envio público de respostas foi desativado.

## Pix via Mercado Pago

Aplique a migração 005. Em produção configure apenas no servidor da Vercel MP_ACCESS_TOKEN, MP_COLLECTOR_ID (ID numérico do recebedor), MP_WEBHOOK_SECRET e SUPABASE_SECRET_KEY. Configure notificações de Pagamentos para https://matheuseleticia2027.com.br/api/pix/webhook. Mantenha PIX_ENABLED ausente até validar a conta e a integração. Para habilitar use PIX_ENABLED=true e publique novamente. Desativar a flag bloqueia novos pedidos sem bloquear notificações pendentes.

POST /api/pix recebe id UUID v4 da tentativa, giftId, amount em centavos e email. O e-mail é encaminhado ao Mercado Pago, sem persistência na tabela. A assinatura é verificada antes da consulta ao provedor. Só pagamentos reais em BRL via Pix para o recebedor configurado e com referência e valor correspondentes podem compor o total. A soma considera apenas o último estado aprovado, sem duplicar notificações. Estorno parcial retira a contribuição inteira do total até conciliação. O valor por operação vai de R$ 1 até o preço do presente. A meta é indicativa e pode ser ultrapassada. Arquive presentes com pagamentos desmarcando a publicação.

Rode node --test tests/pix.mjs no Node 24. Antes da ativação configure limites de requisição no firewall da Vercel, valide os eventos em ambiente de teste isolado e confira a disponibilidade de Pix na conta. Eventos de teste não são creditados na produção.

### Retomada da integração Pix
- Projeto Supabase com a migração 005 aplicada. Aplicação do Mercado Pago criada com API de Payments e webhook de produção salvo.
- Variáveis de produção gravadas na Vercel. Não registrar valores no repositório. A publicação anterior não recebeu os novos segredos.
- Manter PIX_ENABLED desativado durante a validação. Fazer novo deploy, conferir a conta recebedora e validar a integração em ambiente de teste isolado, incluindo a assinatura, notificações duplicadas e estornos. Configurar limites de requisições antes da ativação.
- O provedor sinalizou futura descontinuação de Payments. Verificar o cronograma e avaliar a API Orders antes da ativação.
