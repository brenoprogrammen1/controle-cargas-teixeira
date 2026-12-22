# Controle de Cargas — Teixeira

Aplicativo web (GitHub Pages) para controle de carregamento de cargas: produtos e caixas carregadas, Planejamento Produtivo em foto, PDF ou planilha Excel, pesos variáveis caixa a caixa, incidentes e relatório em Excel com visual profissional em vermelho e branco. Interface em vermelho e branco, otimizada para celular, em português.

## Como publicar no GitHub Pages

1. Suba estes arquivos na raiz do repositório: `index.html`, `style.css`, `app.js` e `README.md`.
2. No GitHub, abra **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)` e salve.
4. Em alguns minutos o site fica em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.
5. No celular, abra o link e use **Adicionar à tela inicial** para usar como aplicativo.

## Uso rápido para a equipe

1. **Entre com seu nome** (sem senha). Ele fica salvo no aparelho e registrado em cada carregamento e incidente. Para trocar, use “Trocar responsável” na aba Relatório.
2. **Arquivo do planejamento:** na aba Foto/Falta, suba o Planejamento Produtivo em **foto, PDF ou planilha Excel** (.xlsx, .xlsm, .xls ou .csv). O app lê **somente as colunas “PEDIDOS CARGA”** (ignora Fábrica, Estoque e Falta Produzir). Confira/corrija os valores, associe itens não reconhecidos ao produto certo (ou ignore) e aplique. A leitura tolera cabeçalho em duas linhas, células mescladas, CSV com “;” e erros comuns de OCR na foto; itens incertos ou linhas cortadas aparecem na conferência com aviso, em vez de sumirem. Na foto, as colunas Pedidos são numeradas pela ordem entre Estoque e Falta (número de carga mal lido no cabeçalho não inventa carga, e cabeçalho parcialmente lido não some com a última carga: a grade de colunas é inferida da geometria das tabelas), os números são lidos três vezes com preparos de imagem diferentes (foto inteira; faixa Pedidos binarizada; faixa Pedidos em tons de cinza, as duas últimas só com dígitos) e as leituras votam por produto e carga: valor confirmado por duas ou mais leituras entra sem marca, valor divergente ou visto por uma leitura só vem marcado com ⚠️ mostrando os valores lidos, e valor absurdo (provável fusão de dígitos) sempre vem marcado, venha de qualquer leitura. Se a foto vier fraca (muitos ⚠️ ou colunas sem número), o app avisa e recomenda enviar a planilha Excel ou fotografar cada tabela de perto. Se o arquivo tiver Carga 1, 2, 3..., cada uma vira um carregamento separado. PDF escaneado sem texto não é lido — nesse caso envie foto ou lance manualmente.
3. **Escolha a carga** em “Qual carga você vai lançar?”. O saldo de uma carga **não** abate a outra, e uma carga posterior fica **bloqueada** até a anterior ser completada ou finalizada (uma carga não atravessa a outra).
4. Informe **placa, motorista e destino** na aba Carga.
5. Conte as caixas na aba **Produtos** (busca + botões grandes de +/−). Os produtos aparecem ordenados por tipo: **Ralados** primeiro, **Manteigas** em segundo e **Queijos embalados** por último — a mesma ordem vale na conferência do planejamento, nos Pesos Variáveis e no relatório.
6. Na aba **Pesos Variáveis**, digite o peso de **cada caixa** e toque em **+ Adicionar caixa**. Cada peso fica guardado um por um; registrar um peso novo não apaga os anteriores. Dá para corrigir ou remover um peso individual.
7. Registre **incidentes** com hora, responsável, perdas e setor. Incidente lançado errado pode ser excluído na própria lista (com confirmação).
8. **Excluir carga:** na aba Carga (ou no Histórico, na aba Relatório), toque em **🗑️ Excluir carga** para apagar uma carga errada ou de teste deste aparelho. O app mostra um resumo e pede confirmação; a exclusão é definitiva neste aparelho e apaga lançamentos, pesos e incidentes daquela carga. As outras cargas não são afetadas — se a excluída era a anterior pendente, a carga seguinte é liberada.
9. Toque em **✅ FINALIZAR CARGA** na aba Carga. O app avisa pendências, gera o **relatório em Excel profissional em vermelho e branco** (título, cabeçalho com placa/motorista/responsável/data, tabelas formatadas e prontas para imprimir; abas `quantidades`, `pesos variaveis` com os pesos um por um e `incidentes`) e oferece compartilhar o arquivo e enviar o resumo pelo WhatsApp e para **custos4@teixeira.com.br** (o envio você confirma no aplicativo de mensagens/e-mail).

## Avisos importantes

- **Os dados ficam salvos apenas no navegador de cada aparelho** (`localStorage`). Eles **não sincronizam entre a equipe**: a carga lançada em um celular não aparece em outro, e limpar os dados do navegador apaga os registros daquele aparelho.
- Por isso, **exporte o backup** (aba Relatório) com frequência e guarde o arquivo. O backup pode ser restaurado no mesmo ou em outro aparelho.
- A **leitura da foto (OCR), do PDF, da planilha Excel (.xlsx) e a geração do relatório** usam bibliotecas carregadas da internet (CDN), então precisam de conexão. O **CSV** é lido pelo próprio app, mesmo sem internet. Sem conexão, também dá para lançar o previsto manualmente na aba Foto/Falta.
- A foto precisa estar reta e nítida; sempre confira os valores lidos antes de aplicar. Foto de tela com reflexo pode gerar leitura errada. PDF e Excel do planejamento são lidos direto das colunas “PEDIDOS CARGA”.
- O login é só o **nome do responsável**, sem senha — serve para identificar quem lançou, não é proteção de acesso.
- Esta é a versão oficial do aplicativo. A versão dentro do Muse tem as mesmas funcionalidades e a mesma ordenação de produtos, mas os **dados não sincronizam** entre as duas (aqui ficam no navegador de cada aparelho; lá, no Muse) — não lance a mesma carga nas duas.
