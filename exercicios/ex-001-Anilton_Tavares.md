Relatório - Ficha 1
Missão 3: Testar como cliente
GET /
Código de estado: [200]
Content-Type: [text/html; charset=utf-8]
GET /horario
Código de estado: [200]
Content-Type: [text/html; charset=utf-8]
GET /campos
Código de estado: [200]
Content-Type: [text/html; charset=utf-8]
GET /reservas
Código de estado: [404]
Content-Type: [text/html; charset=utf-8]









Missão 4: O Relatório

Entreguem as respostas no relatorio.md:
A analogia: No polidesportivo, quem é o cliente, quem é o empregado (a API), o que é o menu e o que é a cozinha? E o que vai ser a despensa, mais à frente na UF? Resposta: [o cliente é o browser, o api no meu caso foi  as rotas que usei que basicamente levam até a a cozinha e tras o prato pronto de volta, a cozinha foi  no meu Express(index.js) que recebe o pedido e processa a lógica]

O npm: O que fez o npm init -y, e o que fez o npm install express? Que ficheiros e pastas apareceram? Resposta: [os ficheieros que aparecem e as pastas sao a pasta node_modules e suas subpastas e aparece tambem o package.json  como ficheiro e ]

O .gitignore: Porque é que a pasta node_modules não vai para o GitHub, e como é que outra pessoa consegue pôr o vosso projeto a funcionar sem ela? Resposta: [ a pasta node_modules vai  ser ignorada por intermédio do nosso comando dado no arquivo de gitginori e quem for trabalhar com o meu projeto consegue trabalhar de boa pq o arquivo ainda existe, apenas está oculto]

O 404: Porque é que /reservas dá 404? Quem escreveu essa resposta, se vocês não escreveram nenhuma rota para ela? Resposta: [isso acontece pq o "/reservas", simplismente nao existe, o 404 é para algo que nao é encontrado]

A porta: O que acontecia se pusessem o polidesportivo na porta 8080 com o servidor da cafeteria ligado? Porque é que o npm run dev é melhor do que o node index.js enquanto programam? Resposta: [iria dar erro de conflito pq o servidor ja esta sendo usado, só pode ter um procersso rodanbdo por vez]
