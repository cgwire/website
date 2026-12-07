---
title: "Por que não continuar usando planilhas ou Notion?"
slug: "por-que-nao-planilhas-ou-notion"
description: "Onde as planilhas e o Notion deixam a desejar na produção de animação e VFX, do status em tempo real à review de mídia, e o que um sistema de acompanhamento dedicado como o Kitsu acrescenta."
subtitle: ""
summary: "O Kitsu é uma ferramenta de gestão de produção pensada para substituir a colcha de retalhos de ferramentas genéricas (planilhas, Notion e licenças caras do ShotGrid) em que os estúdios de animação e VFX costumam se apoiar. Enquanto as planilhas não oferecem acompanhamento de status em tempo real, controle de versões nem mapeamento de dependências, e o Notion deixa a desejar na review de mídia e na visibilidade do pipeline em tempo real, o ShotGrid traz custos de licença altos e complexidade. Essas ferramentas \"gratuitas\" ou conhecidas têm custos ocultos: horas extras de coordenação, falhas de comunicação, dependências esquecidas e fluxos de review caóticos. O Kitsu resolve essas lacunas com versionamento automático, acompanhamento de dependências entre assets e shots, fluxos de aprovação estruturados e visibilidade adequada a cada função, tudo disponível em open source sem custo inicial, com uma API completa para a integração com o pipeline."
image: "change-management-kitsu.png"
---

A gente entende. A ferramenta que você tem é a que você conhece. Mas o "bom o suficiente" tem um preço: horas extras, entregas perdidas e esgotamento.

## A pergunta honesta

Todos os estúdios com quem conversamos tentaram fazer funcionar com as ferramentas que já tinham. Planilhas para as listas de shots. Notion para os quadros de tarefas. Talvez o ShotGrid, se o estúdio for grande o bastante para pagar as licenças e a equipe de TI que o mantém. E, por um tempo, funciona.

Aí a produção cresce. Os prazos apertam. A equipe dobra. E de repente o "bom o suficiente" vira o que atrasa tudo.

### Planilhas: feitas para números, não para pipelines

As planilhas são excelentes naquilo para que foram criadas: dados estáticos, tabelas financeiras, listas simples.

Elas não foram feitas para:

- Acompanhar o status em tempo real de mais de 200 shots, cada um com várias etapas de pipeline
- Controle de versões: quando três pessoas atualizam a mesma célula no mesmo dia, o trabalho de alguém desaparece
- Dependências: uma planilha não consegue dizer que o Lighting está bloqueado porque o Rigging não terminou
- Fluxos de review: não dá para anexar um playblast a uma célula e reunir anotações com timecode de um supervisor em Paris

Os improvisos se acumulam. O código de cores vira uma segunda língua. As colunas se multiplicam. O arquivo fica lento. Sempre tem alguém trabalhando na "versão errada". Um único salvamento esquecido cria um conflito que ninguém consegue resolver direito.

O custo oculto: coordenadores de produção que gastam de 30 a 40% do tempo mantendo a planilha em vez de gerenciar a produção.

### Notion: excelente para documentação, não para acompanhar a produção

O Notion é uma ferramenta realmente boa. Para wikis, documentação interna e gestão leve de projetos. Mas ele esbarra em limites claros no contexto de produção:

- Sem review nem anotação de mídia nativas: você acaba mandando links para o Frame.io, o Vimeo ou threads de e-mail e perde o rastro
- Sem mapeamento de dependências entre assets e shots: não dá para ver de relance quais shots estão esperando o rig de um personagem
- Sem status do pipeline em tempo real: um quadro kanban atualizado manualmente pelos artistas só é tão preciso quanto o último login deles
- Sem acompanhamento de cotas nem de horas pensado para o fluxo de trabalho dos artistas

Você acaba com uma camada de documentação que descreve a produção, mas não a conduz. Ainda precisa de outro sistema, ou de cinco, para preencher as lacunas.

### ShotGrid: poderoso, mas a que preço?

O ShotGrid (ou Shotgun, ou Flow) é uma ferramenta de produção legítima. Mas ele traz contrapartidas reais que os estúdios levantam com frequência quando falam com a gente:

- Custos de licença que crescem rápido e o deixam fora do alcance de estúdios de porte médio e escolas
- Sobrecarga de configuração: adaptar o ShotGrid ao seu pipeline exige uma configuração considerável, muitas vezes com um TD de pipeline dedicado
- Aprisionamento ao fornecedor: os seus dados ficam no ecossistema da Autodesk, nas condições da Autodesk
- Complexidade para os artistas: a interface é densa, e a adoção pelos artistas é uma dificuldade recorrente

O ShotGrid foi feito para grandes estruturas de VFX com equipes de infraestrutura dedicadas. Se é o seu caso, ele pode atender bem. Se não é, você paga preço de ferramenta corporativa por funcionalidades de que não precisa, enquanto briga com uma interface que não foi pensada para o seu fluxo de trabalho.

::customer-story-content-block{slug="ryff"}
::

## Os custos ocultos do "bom o suficiente"

O preço de etiqueta das ferramentas gratuitas nunca é o preço real. Veja o que você está gastando de fato:

| Custo | Como aparece |
|---|---|
| Tempo de coordenação | Horas refazendo planilhas quebradas e correndo atrás de status manualmente |
| Falhas de comunicação | Revisões feitas na versão errada; ciclos de aprovação recomeçados |
| Dependências esquecidas | O artista termina um shot que não pode ser renderizado porque um asset não foi aprovado |
| Caos nas reviews | Feedback espalhado entre e-mail, Slack e post-its em gravações de tela |
| Integração lenta | Cada novo contratado aprende do zero o seu sistema de planilhas personalizado |
| Nenhum histórico | Quando uma entrega dá errado, não há registro claro do que aconteceu e quando |

Todos esses custos aparecem como crunch, rotatividade e orçamentos estourados.

## Os problemas concretos que o Kitsu foi feito para resolver

- Versionamento: cada preview enviado ao Kitsu é versionado automaticamente. Os supervisores fazem review da versão mais recente. Os artistas sempre sabem qual feedback se aplica a qual iteração. Não existe mais "espera, qual arquivo a gente está vendo?"
- Dependências: as ferramentas de breakdown e casting do Kitsu permitem mapear quais assets são necessários para quais shots. Quando o rig de um personagem atrasa, você vê na hora quais shots estão em risco, antes que o pipeline descubra da pior forma.
- Aprovações: retakes e aprovações passam por um sistema de status definido, com o histórico completo dos comentários. Nada se perde numa thread do Slack. Nada é marcado como concluído antes de passar de fato por review.
- Visibilidade: produtores, diretores e clientes têm a visão de que precisam, sem que os coordenadores passem metade do dia montando apresentações.

## Então, por que trocar agora?

Porque o custo da troca é finito, e o custo de ficar é contínuo.

Migrar para o Kitsu costuma levar dias, não meses. A versão open source não custa nada para testar. E como os seus dados ficam expostos por uma API REST e Python completa, o Kitsu se integra com as ferramentas de pipeline que você já usa.

Os estúdios que adiam a troca fazem isso porque ela parece arriscada. Construímos o Kitsu para que esse risco seja o menor possível.

::quote-content-block{slug="mdhr"}
::
