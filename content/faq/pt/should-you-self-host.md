---
title: "Vale a pena auto-hospedar o Kitsu?"
slug: "vale-a-pena-auto-hospedar-o-kitsu"
description: "Quanto custa de verdade auto-hospedar o Kitsu para um estúdio de 50 pessoas em dois anos, os riscos que as médias escondem e qual opção combina com a sua equipe."
subtitle: ""
summary: "Para um estúdio de 50 pessoas, a questão não é se um profissional de TI competente consegue manter o Kitsu funcionando na média. É o que acontece nas semanas ruins. Auto-hospedar a sério nesse porte significa dois administradores treinados, restaurações testadas, atualizações planejadas e monitoramento do armazenamento: cerca de 300 a 600 horas de operação em dois anos, mais o hardware. O Kitsu Cloud no plano Production custa €36.000 no mesmo período. Quando essas horas são valorizadas pelo custo real de profissionais qualificados, uma instalação auto-hospedada séria costuma sair mais cara que a assinatura. O custo da auto-hospedagem está menos na média do que na variância: uma migração que falha, um backup que nunca foi restaurado, um administrador que sai, um disco de previews cheio ou uma pane duas semanas antes de uma entrega. A página documenta esses cenários e propõe uma decisão em três caminhos: sem TI, Cloud; com um administrador, no mínimo Partners e uma dependência assumida dessa pessoa; com dois administradores e processos documentados, a auto-hospedagem é viável, com Partners recomendado. O Cloud é um seguro contra a variância, não uma economia de horas de TI."
image: "self-hosting-cost-kitsu.png"
---

O Kitsu é gratuito e open source, e cerca de 400 estúdios o usam auto-hospedado hoje. A licença não custa nada. Mas operá-lo bem custa, e para um estúdio de 50 pessoas a conta é maior do que a maioria das estimativas sugere.

## A resposta curta

Em dois anos, um estúdio de 50 pessoas paga o seguinte por cada opção:

| Opção | Custo em dois anos | O que a sua equipe ainda faz |
|---|---|---|
| Kitsu Cloud, plano Production | €36.000 (€30 por usuário por mês, cobrança anual) | Nada de infraestrutura |
| Kitsu Cloud, plano Studio | €42.000 (€35 por usuário por mês, cobrança anual) | Nada de infraestrutura |
| Auto-hospedado, feito a sério | Cerca de 300 a 600 horas de operação, mais o hardware | Tudo |
| Auto-hospedado com Partners (16 a 100 usuários) | €7.000 em contribuições, mais as mesmas horas e o mesmo hardware | Tudo, com uma linha direta com a equipe da CGWire |

O valor da auto-hospedagem pressupõe dois administradores treinados, para que a instância não dependa de uma única pessoa, e restaurações testadas.

Para comparar os dois, divida o preço do Cloud pelas horas. €36.000 em 300 horas dá €120 por hora; em 600 horas, €60 por hora.

Se o custo total de um administrador qualificado no seu estúdio estiver acima dessa linha, a auto-hospedagem séria custa mais que o Cloud antes mesmo de você comprar um único servidor. É o caso da maioria dos estúdios que contratam profissionais de TI qualificados.

E essa comparação ainda favorece a auto-hospedagem, porque mede apenas a média. A diferença real está na variância.

## Por que o custo médio é a pergunta errada

Uma tabela de custo total de propriedade supõe que todo mês se parece com o mês médio. Na prática, a produção não funciona assim.

Uma instância que cai numa terça-feira custa algumas horas de administração. Mas a mesma pane duas semanas antes de uma entrega trava as reviews, congela os status das tarefas e tira o administrador de todo o resto enquanto os supervisores esperam. As horas na fatura são as mesmas, mas o custo para a produção sobe rápido.

A auto-hospedagem pode ser bem feita. A questão é se o seu estúdio está estruturado para absorver as semanas ruins, e quanto custa estar estruturado assim.

## Para onde vão as horas

Os números abaixo são estimativas nossas para um estúdio de 50 pessoas em dois anos, com base nas etapas descritas na [documentação de auto-hospedagem](https://dev.kitsu.cloud/self-hosting/setup). Os seus números reais dependem da sua infraestrutura, do seu ritmo de atualizações e de quanto disso a sua equipe já automatiza.

| Tarefa | Horas estimadas em dois anos | Base |
|---|---|---|
| Instalação inicial e hardening | 40 a 80 | Configuração manual de Python, Node, PostgreSQL, Redis, servidor web, fila de jobs e busca de texto completo |
| Atualizações e migrações de schema do Zou | 50 a 100 | Atualizar o pacote do Zou, executar `zou upgrade-db`, atualizar o front-end do Kitsu, testar antes em staging; supõe um ciclo planejado por trimestre |
| Backups e testes de restauração | 50 a 100 | Automatizar os dumps do banco de dados e os backups da pasta de previews, depois uma restauração de teste mensal em uma instância PostgreSQL separada |
| Armazenamento de previews | 20 a 40 | Planejamento de capacidade e expansão de volumes; a documentação recomenda de 2,5 a 3 vezes o tamanho de todos os arquivos enviados |
| SSO | 10 a 30 | Configuração de LDAP, SAML ou OIDC, depois manutenção quando o seu provedor de identidade muda |
| Patches de segurança | 50 a 100 | Sistema operacional, PostgreSQL, Redis, dependências Python e Node, certificados TLS |
| Monitoramento e rotação de logs | 40 a 80 | Alertas, gestão de logs, verificações de rotina, primeira resposta a incidentes |
| Segundo administrador e runbooks | 40 a 80 | Treinar uma segunda pessoa, manter os procedimentos atualizados, garantir que as duas executem atualizações e restaurações |
| **Total** | **300 a 600** | |

O hardware vem por cima. Para 31 a 80 usuários, a documentação indica um mínimo recomendado de 4 núcleos e 15 GB de RAM, com o banco de dados em uma VM separada e a pasta de previews em um volume próprio.

Duas linhas costumam ficar de fora das estimativas internas: os testes de restauração e o segundo administrador. São também as duas linhas que decidem se o resto da tabela se sustenta durante um incidente.

## Cenários de risco

As situações que não aparecem numa média mensal. Nenhuma exige mais azar do que uma produção de dois anos normalmente traz.

### Uma migração falha

Atualizar o Zou inclui uma migração do schema do banco de dados. Se ela falhar no meio do caminho, ou se a nova versão se comportar de outra forma com os seus dados ou as suas integrações personalizadas, o guia de atualização não descreve um downgrade. O seu caminho de volta é o dump do banco feito antes da atualização, restaurado com a versão anterior do Zou. Se esse dump não foi feito, ou foi feito com a versão errada, a volta vira uma reconstrução.

### Um backup nunca foi restaurado

A documentação observa que restaurar um banco de dados exige que as versões da API de origem e de destino sejam iguais, senão o schema pode não bater. Um estúdio que faz dump do banco toda noite há um ano, passando por várias atualizações, sem nunca ter restaurado nenhum, não sabe se os seus backups funcionam. Os arquivos de preview têm backup separado, com ferramentas que a documentação deixa a seu critério. A primeira restauração real costuma ser o momento em que uma falha é descoberta.

### O administrador vai embora

Uma instância auto-hospedada do Kitsu carrega decisões: onde fica o arquivo de ambiente, como os serviços são iniciados, qual backend de armazenamento é usado, o que foi personalizado e por quê. Se uma única pessoa tomou essas decisões, elas vão embora com ela. A comunidade pública no Discord é ativa e prestativa, mas não tem como explicar a um novo contratado como a sua instância foi montada.

### O disco de previews enche durante o render

O volume de previews não cresce de forma linear. Ele atinge o pico quando a produção está enviando mais trabalho, o que geralmente acontece perto da entrega. Quando o volume de previews enche, os uploads e o transcoding param, e os artistas não conseguem enviar trabalho para review. Expandir um volume é rotina num dia tranquilo e estressante quando cinquenta pessoas estão esperando.

### Um incidente cai em cima de um prazo

O tempo de recuperação é o diagnóstico, mais a restauração do banco, mais os arquivos de preview, mais a verificação de que as integrações voltaram a se conectar. Durante esse tempo, os supervisores não conseguem fazer review, os produtores não veem os status e os artistas trabalham sem feedback. Esse custo se mede em dias de produção.

## Qual opção combina com o seu estúdio

A resposta depende da sua equipe, não das suas preferências de infraestrutura.

- **Você não tem TI dedicada.** Use o Kitsu Cloud. Auto-hospedar sem alguém responsável significa que os cenários acima acontecem sem ninguém preparado para eles.
- **Você tem um administrador.** A auto-hospedagem é possível, mas a instância depende da disponibilidade e da memória de uma só pessoa. Se seguir por esse caminho, entre no [programa Partners](/pt/partners) no mínimo (€3.500 por ano para 16 a 100 usuários), para ter uma linha direta com a equipe da CGWire quando algo der errado, e assuma a dependência de forma explícita, não por omissão. O Partners não é um contrato de suporte com SLA; é acesso às pessoas que desenvolvem o Kitsu.
- **Você tem dois administradores treinados e processos documentados.** A auto-hospedagem é viável. "Documentados" significa runbooks escritos para atualizações e restaurações, testes de restauração com calendário definido e as duas pessoas tendo de fato executado cada procedimento. O Partners continua recomendado, para ter acesso à equipe em problemas que vão além da sua própria instalação.

Se o seu estúdio precisa manter os dados nos próprios servidores, mas não se encaixa no terceiro caminho, **o on-premise gerenciado é a opção feita para esse caso**: a CGWire opera o Kitsu na sua infraestrutura.

## O Cloud é um seguro, não uma economia

O Kitsu Cloud elimina trabalho, porque o trabalho de TI é caro no mês médio. Mais importante ainda, ele elimina os riscos ligados à auto-hospedagem: a migração que falha, o backup nunca testado, a saída de alguém, o disco cheio, a pane em cima de um prazo. Esses riscos passam para uma equipe que opera muitas instâncias e lida com eles continuamente.

Se o seu estúdio consegue arcar sozinho com essa variância, a auto-hospedagem é uma escolha legítima, e muitos estúdios a fazem bem. Se você auto-hospeda a sério, o Partners é o mínimo.

A comparação das quatro opções está na página [Cloud, Partners ou auto-hospedado](/pt/auto-hospedado).
