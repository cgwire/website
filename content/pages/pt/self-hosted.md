---
title: "Como usar o Kitsu"
slug: "self-hosted"
---

<div class="section-subtitle has-text-centered mt2">Como usar o Kitsu</div>

<h2 class="section-title has-text-centered">Cloud, Partners ou auto-hospedado</h2>

O Kitsu é open source e funciona com várias opções de hospedagem. A maioria dos nossos clientes usa o Kitsu Cloud, onde cuidamos de tudo para eles. Estúdios que precisam de controle total podem hospedá-lo por conta própria. Veja abaixo as opções, o que cada uma exige de você e o que fica por nossa conta.

### Em resumo

- **Cloud**: nós operamos o Kitsu para você. A forma mais rápida de começar, com suporte direto, de €30 a €35 por usuário por mês. O caminho padrão para a maioria dos estúdios.
- **Partners**: uma contribuição anual que financia o desenvolvimento do Kitsu, com uma linha direta com a equipe da CGWire. Para estúdios que querem apoiar o projeto e ter influência direta no roadmap.
- **Auto-hospedado**: você roda o Kitsu na sua própria infraestrutura, de graça e em open source. Para equipes com capacidade interna de TI e necessidades rígidas de controle dos dados.
- **On-premise gerenciado**: nós operamos o Kitsu nos seus servidores. Une a operação em nuvem à residência dos dados no seu estúdio. Sob orçamento.

### Comparação

::comparison-table{:features="features"}
::

### Kitsu Cloud

O Kitsu Cloud é a forma mais rápida de colocar um estúdio para funcionar no Kitsu. Hospedamos a aplicação e cuidamos das atualizações, dos backups, do monitoramento e da fila de processamento de vídeo. Você tem um ambiente pronto em horas, não em semanas.

O suporte é direto: você fala com a equipe da CGWire, as mesmas pessoas que desenvolvem o produto. O onboarding está incluído. As novas funcionalidades chegam à sua instância assim que são lançadas, sem nenhum trabalho de atualização do seu lado.

A infraestrutura fica na Europa. Segurança, aplicação de patches e resposta a incidentes fazem parte do nosso trabalho contínuo. Publicamos um relato detalhado desse trabalho no blog: [a deep dive into our hosting infrastructure](https://blog.cg-wire.com/deep-dive-into-our-hosting-infrastructure/).

O Cloud é ideal para estúdios que querem se concentrar na produção, e não na infraestrutura. É o caminho padrão para a maioria dos nossos clientes.

### Kitsu Studio Partners

O programa Partners é uma contribuição anual que financia o desenvolvimento do Kitsu, em troca de uma linha direta com a equipe da CGWire: um Discord privado, nossa disponibilidade quando algo dá errado na sua instância, a possibilidade de encomendar desenvolvimentos sob medida e voz ativa no roadmap. Não é um contrato de suporte com SLA, nem uma condição para usar o Kitsu.

O programa está em fase de lançamento, e os primeiros estúdios que entram ajudam a moldá-lo. Você
ainda pode fazer parte do grupo fundador.

Planos anuais de acordo com o tamanho do estúdio. Todos os detalhes estão na página do Partners.

<p class="has-text-centered compare-cta">
  <a href="/partners" class="button is-large">Conheça o programa Partners</a>
</p>

### Hospedar o Kitsu por conta própria

O Kitsu é gratuito e open source sob a licença AGPL, com um repositório público em github.com/cgwire/kitsu. Você pode instalá-lo nos seus próprios servidores e usá-lo sem nos pagar nada. Cerca de 200 estúdios fazem isso hoje.

A instalação está documentada passo a passo em [dev.kitsu.cloud/self-hosting/setup.html](https://dev.kitsu.cloud/self-hosting/setup.html). A configuração é manual (Python, Node, PostgreSQL, Redis, servidor web) e resulta em uma instância do Kitsu que você controla de ponta a ponta. A documentação também cobre atualizações, backups e monitoramento.

Hospedar por conta própria significa que você fornece a infraestrutura, cuida dos backups e do monitoramento, protege a aplicação e faz as atualizações no seu ritmo. O volume de trabalho depende do tamanho e das ambições do seu estúdio: de uma atenção em meio período para uma instância pequena a uma função técnica dedicada para uma grande. Nossa comunidade no Discord é ativa, e quem hospeda o Kitsu por conta própria costuma se ajudar nas questões técnicas.

A hospedagem própria é o caminho certo para estúdios com capacidade interna de TI que querem controle total, ou para estúdios em que cláusulas de residência de dados ou de proteção de propriedade intelectual a exigem. Para todos os outros, o Cloud ou a opção on-premise gerenciada costumam ser mais adequados.

### On-premise gerenciado: o melhor dos dois mundos

Para estúdios que precisam manter os dados na própria infraestrutura, mas querem o conforto operacional da nuvem, oferecemos uma opção on-premise gerenciada. A CGWire instala e opera o Kitsu nos seus servidores: a segurança, as atualizações, os backups e o monitoramento ficam por nossa conta, mas toda a stack fica dentro do seu estúdio.

É a opção que une o que a hospedagem própria oferece em soberania ao que o Cloud oferece em operação. Ela custa mais que o Cloud, porque mantemos uma infraestrutura dedicada para o seu estúdio, mas é a resposta certa para produções com cláusulas rígidas de residência de dados que também querem uma experiência gerenciada.

<p class="has-text-centered compare-cta">
  <a href="mailto:support@cg-wire.com?subject=Managed%20on-premise%20Kitsu" class="button is-large">Fale com a gente</a>
</p>

### Apoiar um projeto independente

A CGWire é independente. Cinco pessoas em Paris, sem investidores externos, sem metas trimestrais. As decisões que tomamos sobre o Kitsu (open source, roadmap público, preços à vista de todos) continuam sendo nossas, e são assim desde o nosso começo, em 2018.

A independência tem um custo, e esse custo é financiado diretamente pelos estúdios que usam a ferramenta. As assinaturas do Cloud e do on-premise gerenciado pagam o desenvolvimento contínuo. As contribuições do Partners pagam o tempo que dedicamos ao trabalho com a comunidade e às conversas que moldam o roadmap. Quem hospeda por conta própria mantém o código saudável ao relatar bugs, abrir issues e contribuir de volta. Cada opção apoia o Kitsu de um jeito diferente e, juntas, elas nos permitem continuar pequenos, focados e presentes a longo prazo.

Seja qual for a opção que combina com o seu estúdio, você faz parte do que mantém o Kitsu sustentável.
