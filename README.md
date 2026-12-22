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

Em /admin use e-mail e senha. A sessão fica em memória e é encerrada ao recarregar. Registre um convidado por pessoa. A presença é administrada manualmente. Presentes começam como rascunho. O Pix continua desligado.

## Confirmação individual

Após a migração inicial, aplique 202612220002_rsvp.sql. Em /admin → Convidados, use Convite → Copiar link e envie em particular. Cada código dá acesso ao nome e à resposta de uma pessoa. Para invalidar um link exposto, escolha Substituir link e envie o novo. A troca preserva a resposta. Não reutilize uma ficha para outra pessoa.

Em /presenca o convidado pode colar o link ou o código, confirmar, recusar ou alterar a resposta. O código fica no fragmento da URL e é enviado à função wedding_rsvp via POST. Para atualizar a lista no painel, clique em Convidados novamente. Recarregar a página encerra a sessão.
