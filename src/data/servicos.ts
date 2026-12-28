import type { IconName } from './icons';

export interface Faq {
  q: string;
  a: string;
}

export interface Servico {
  slug: string;
  nome: string;
  // Palavra-chave principal da página (usada no H1 e no title)
  keyword: string;
  resumo: string;
  metaDescription: string;
  icon: IconName;
  // Como o cliente chama o equipamento ("sua geladeira", "seu freezer")
  equipamento: string;
  intro: string[];
  sinais: string[];
  comoFazemos: string[];
  faq: Faq[];
}

export const servicos: Servico[] = [
  {
    slug: 'conserto-de-geladeira',
    nome: 'Conserto de Geladeira',
    keyword: 'Conserto de geladeira em Pernambuco',
    resumo: 'Geladeira que não gela, vaza água, faz barulho ou não liga: diagnóstico e conserto de todas as marcas.',
    metaDescription:
      'Conserto de geladeira em Pernambuco: não gela, vazando água, fazendo barulho ou sem ligar. Frost free, duplex, inverse e side by side. Serviço com garantia. Chame no WhatsApp.',
    icon: 'fridge',
    equipamento: 'sua geladeira',
    intro: [
      'Geladeira parada é comida estragando. A Mago Refrigeração faz o conserto e a manutenção de geladeiras de todas as marcas e modelos: frost free, cycle defrost, duplex, inverse, side by side e inverter.',
      'O técnico encontra a causa do defeito, seja no compressor, no relé, no termostato, no sensor, na placa eletrônica, na resistência de degelo, no ventilador ou em vazamento de gás, explica o que precisa ser feito e faz o reparo, com garantia no serviço.',
    ],
    sinais: [
      'A geladeira parou de gelar ou gela pouco',
      'O freezer funciona, mas a parte de baixo não gela',
      'Água escorrendo por dentro ou poça no chão',
      'Barulho alto, estalos ou motor que liga e desliga toda hora',
      'Gelo acumulando no fundo ou nas paredes',
      'A geladeira não liga ou o painel apagou',
      'Borracha da porta solta, rasgada ou sem vedar',
    ],
    comoFazemos: [
      'Você conta o defeito pelo WhatsApp e informa a marca e o modelo',
      'O técnico testa compressor, parte elétrica, degelo, ventilação e gás para achar a causa',
      'O técnico explica o defeito e passa o orçamento do conserto',
      'Fazemos o reparo e testamos a geladeira funcionando',
    ],
    faq: [
      {
        q: 'Minha geladeira parou de gelar. Tem conserto?',
        a: 'Na maioria das vezes, sim. As causas mais comuns são relé ou protetor térmico queimado, falha no degelo (frost free), ventilador parado, termostato ou sensor com defeito e falta de gás por vazamento. O técnico testa cada item para indicar o conserto certo.',
      },
      {
        q: 'Vocês consertam geladeira frost free e inverter?',
        a: 'Sim. Atendemos geladeiras frost free, cycle defrost, duplex, inverse, side by side e modelos inverter, incluindo reparo de placa eletrônica e sistema de degelo.',
      },
      {
        q: 'O conserto de geladeira tem garantia?',
        a: 'Sim. Os serviços da Mago Refrigeração têm garantia.',
      },
    ],
  },
  {
    slug: 'conserto-de-freezer',
    nome: 'Conserto de Freezer',
    keyword: 'Conserto de freezer horizontal e vertical',
    resumo: 'Freezer horizontal ou vertical que não congela, acumula gelo ou desarma: conserto para casa e comércio.',
    metaDescription:
      'Conserto de freezer horizontal e vertical em Pernambuco. Freezer não congela, acumula gelo ou não liga? Assistência técnica com garantia para casa e comércio. Chame no WhatsApp.',
    icon: 'freezer',
    equipamento: 'seu freezer',
    intro: [
      'Freezer que não congela coloca em risco toda a mercadoria guardada. Consertamos freezers horizontais e verticais, de uma ou duas tampas, de uso doméstico e comercial, de todas as marcas.',
      'Verificamos compressor, relé, termostato, ventilador do condensador, vedação das tampas e a carga de gás. Quando há vazamento, o furo é localizado e corrigido antes da nova carga, para o defeito não voltar.',
    ],
    sinais: [
      'O freezer não congela ou os produtos estão amolecendo',
      'Motor funcionando sem parar, ou que não parte',
      'Muito gelo acumulado nas paredes em pouco tempo',
      'Laterais esquentando demais',
      'Tampa que não fecha direito ou borracha ressecada',
      'Disjuntor desarmando quando o freezer liga',
    ],
    comoFazemos: [
      'Você descreve o problema pelo WhatsApp, com foto do freezer se puder',
      'O técnico testa a parte elétrica, o compressor e a pressão do gás',
      'O técnico explica o defeito e passa o orçamento do conserto',
      'Consertamos e conferimos se o freezer volta a baixar a temperatura',
    ],
    faq: [
      {
        q: 'Meu freezer liga, mas não congela. O que pode ser?',
        a: 'Os motivos mais comuns são falta de gás por vazamento, compressor fraco, termostato desregulado ou com defeito e condensador sujo. Só o teste no equipamento confirma a causa.',
      },
      {
        q: 'Vocês atendem freezer de comércio?',
        a: 'Sim. Atendemos freezers de mercados, bares, restaurantes, sorveterias, açougues e também os de uso doméstico.',
      },
      {
        q: 'Vale a pena consertar um freezer antigo?',
        a: 'Depende do defeito e do estado do gabinete. Depois do diagnóstico, o técnico informa o valor do conserto para você comparar com o preço de um novo e decidir.',
      },
    ],
  },
  {
    slug: 'freezer-de-sorveteria',
    nome: 'Freezer de Sorveteria',
    keyword: 'Conserto de freezer de sorveteria',
    resumo: 'Manutenção de freezers expositores, conservadoras de sorvete e açaí e expositores verticais.',
    metaDescription:
      'Conserto e manutenção de freezer de sorveteria em Pernambuco: expositor de sorvete, conservadora de açaí e freezer vertical. Evite perder mercadoria. Serviço com garantia.',
    icon: 'cone',
    equipamento: 'o freezer da sua sorveteria',
    intro: [
      'Sorvete e açaí não perdoam freezer fraco: poucos graus a mais já mudam a textura e podem fazer você perder o estoque. Fazemos o conserto e a manutenção de freezers expositores de sorvete, conservadoras com tampa de vidro e expositores verticais.',
      'Atendemos sorveterias, açaiterias, lanchonetes e padarias, cuidando de compressor, gás, termostato, ventiladores, tampas de vidro e vedação, para o equipamento manter a temperatura mesmo com abre e fecha o dia todo.',
    ],
    sinais: [
      'Sorvete mole ou cristalizando',
      'Freezer que não chega à temperatura de conservação',
      'Vidro suando ou embaçando demais',
      'Gelo acumulado nas bordas e nas tampas',
      'Tampas de vidro que não correm ou não vedam',
      'Motor fazendo barulho ou esquentando muito',
    ],
    comoFazemos: [
      'Você chama no WhatsApp e informa o tipo de freezer e o defeito',
      'O técnico vai até a sua loja e faz o diagnóstico no equipamento',
      'O técnico explica o defeito e passa o orçamento do conserto',
      'Consertamos e conferimos a temperatura do freezer em funcionamento',
    ],
    faq: [
      {
        q: 'Vocês atendem dentro da sorveteria?',
        a: 'Sim. O atendimento é feito na sua loja, para o equipamento voltar a funcionar no lugar.',
      },
      {
        q: 'Fazem manutenção preventiva em freezer de sorvete?',
        a: 'Sim. A limpeza do condensador e a revisão de ventiladores, vedação e parte elétrica ajudam o freezer a gelar melhor, gastar menos energia e quebrar menos na alta temporada.',
      },
      {
        q: 'Atendem freezer expositor vertical de porta de vidro?',
        a: 'Sim. Atendemos expositores verticais, conservadoras horizontais com tampa de vidro e freezers comuns.',
      },
    ],
  },
  {
    slug: 'refrigeracao-para-acougue',
    nome: 'Câmara Fria e Freezer de Açougue',
    keyword: 'Manutenção de câmara fria e freezer de açougue',
    resumo: 'Câmaras frias, balcões expositores e freezers de açougue com manutenção corretiva e preventiva.',
    metaDescription:
      'Manutenção de câmara fria, balcão expositor e freezer de açougue em Pernambuco. Evaporador, unidade condensadora, degelo e gás. Serviço com garantia. Chame no WhatsApp.',
    icon: 'fan',
    equipamento: 'a refrigeração do seu açougue',
    intro: [
      'No açougue, a refrigeração não pode falhar: carne fora da temperatura é prejuízo e risco para o cliente. Fazemos a manutenção de câmaras frias de resfriados e congelados, balcões expositores de carnes e freezers.',
      'Cuidamos do evaporador e seus ventiladores, da unidade condensadora, do sistema de degelo, do controlador de temperatura, da carga de gás e da vedação das portas, tanto em chamados de conserto quanto em manutenção preventiva.',
    ],
    sinais: [
      'A câmara fria não baixa a temperatura',
      'Evaporador coberto de gelo',
      'Ventiladores parados ou fazendo barulho',
      'Água pingando dentro da câmara',
      'Compressor desarmando ou que não parte',
      'Balcão expositor que não mantém a carne gelada',
      'Porta da câmara sem vedação',
    ],
    comoFazemos: [
      'Você chama no WhatsApp e explica o que está acontecendo',
      'O técnico vai ao açougue e inspeciona evaporador, condensadora, degelo e comandos',
      'O técnico explica o defeito e passa o orçamento do conserto',
      'Fazemos o conserto e acompanhamos a temperatura baixar',
    ],
    faq: [
      {
        q: 'Vocês fazem manutenção de câmara fria?',
        a: 'Sim. Atendemos câmaras frias de resfriados e de congelados, com reparo em evaporador, unidade condensadora, degelo, controlador e vazamento de gás.',
      },
      {
        q: 'Atendem balcão expositor de açougue?',
        a: 'Sim. Fazemos o conserto de balcões refrigerados de carnes, além de freezers horizontais e verticais.',
      },
      {
        q: 'Fazem manutenção preventiva para açougue?',
        a: 'Sim. A preventiva inclui limpeza de condensador e evaporador e revisão de ventiladores, degelo, parte elétrica e vedação, o que reduz as paradas inesperadas.',
      },
    ],
  },
  {
    slug: 'ilhas-e-expositores',
    nome: 'Ilhas e Expositores Refrigerados',
    keyword: 'Conserto de ilha de congelados e expositor refrigerado',
    resumo: 'Ilhas de congelados, balcões e expositores de mercados, padarias e conveniências funcionando de novo.',
    metaDescription:
      'Conserto de ilha de congelados, balcão e expositor refrigerado em Pernambuco, para mercados, padarias e conveniências. Assistência técnica com garantia. Chame no WhatsApp.',
    icon: 'island',
    equipamento: 'sua ilha ou expositor',
    intro: [
      'Ilha de congelados ou expositor parado é venda perdida. Fazemos o conserto e a manutenção de ilhas de congelados, balcões refrigerados e expositores verticais de mercados, mercadinhos, padarias, conveniências e restaurantes.',
      'O serviço cobre compressor, gás, ventiladores, termostato ou controlador, iluminação, tampas e portas de vidro e limpeza do condensador, que é uma das causas mais comuns de equipamento comercial gelando pouco.',
    ],
    sinais: [
      'Ilha que não congela ou produtos amolecendo',
      'Expositor de bebidas que não gela',
      'Vidros suando ou com gelo',
      'Equipamento desarmando o disjuntor',
      'Ventilador parado ou barulhento',
      'Água escorrendo embaixo do equipamento',
    ],
    comoFazemos: [
      'Você chama no WhatsApp e informa o equipamento e o defeito',
      'O técnico vai ao seu comércio e faz o diagnóstico',
      'O técnico explica o defeito e passa o orçamento do conserto',
      'Consertamos e testamos o equipamento em funcionamento',
    ],
    faq: [
      {
        q: 'Atendem mercados e mercadinhos?',
        a: 'Sim. Atendemos ilhas de congelados, balcões e expositores de mercados, mercadinhos, padarias, conveniências e restaurantes.',
      },
      {
        q: 'Vocês consertam expositor vertical de bebidas?',
        a: 'Sim. Atendemos expositores verticais de porta de vidro, usados para bebidas, laticínios e congelados.',
      },
      {
        q: 'O serviço em equipamento comercial tem garantia?',
        a: 'Sim. Os serviços da Mago Refrigeração têm garantia.',
      },
    ],
  },
];

export function getServico(slug: string) {
  return servicos.find((s) => s.slug === slug);
}
