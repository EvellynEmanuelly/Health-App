import {
  Cross,
  Heart,
  Brain,
  Shield,
  Stethoscope,
  Thermometer,
  Pill,
  Badge as Bandage,
  Activity,
  Droplets,
  Wind,
  Citrus as Virus,
  HomeIcon,
  AlertTriangle,
  Apple,
  Dumbbell,
  Baby,
  Users,
} from "lucide-react"
import type { HealthData, Category } from "@/types/health"

export const healthData: HealthData = {
  "primeiros-socorros": {
    title: "Primeiros Socorros",
    icon: <Cross className="w-6 h-6" />,
    color: "bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400",
    description: "Cuidados emergenciais básicos",
    tips: [
      {
        id: "1",
        title: "Cortes e Arranhões",
        description: "Como tratar ferimentos superficiais",
        content:
          "1. Lave as mãos e, se sangrar, pressione com pano limpo por alguns minutos sem ficar soltando\n2. Lave o ferimento com água corrente limpa e sabão ao redor\n3. Não retire objeto cravado; cubra e procure atendimento\n4. Cubra com curativo limpo e troque se molhar ou sujar\n\nProcure atendimento se:\n• Sangramento não para após pressão\n• Corte profundo, aberto ou com sujeira que não sai\n• Mordida, objeto cravado ou sinais de infecção (vermelhidão, calor, pus, febre)\n• Vacina do tétano atrasada ou desconhecida",
        icon: <Bandage className="w-5 h-5" />,
        category: "primeiros-socorros" as Category,
      },
      {
        id: "2",
        title: "Queimaduras Leves",
        description: "Primeiros socorros e quando procurar atendimento",
        content:
          "1. Afaste da fonte de calor e retire anéis/roupas soltas perto da área (sem puxar tecido grudado)\n2. Resfrie com água corrente em temperatura ambiente por cerca de 20 minutos\n3. Não use gelo, pasta de dente, manteiga, óleo ou pomadas caseiras\n4. Não fure bolhas; cubra com pano limpo ou gaze sem apertar\n\nLigue 192 / procure atendimento se:\n• Rosto, mãos, pés, genitais ou articulações\n• Área grande, bolhas extensas, pele branca/escura ou pouca dor\n• Queimadura elétrica ou química, criança ou idoso",
        icon: <Thermometer className="w-5 h-5" />,
        category: "primeiros-socorros" as Category,
      },
      {
        id: "3",
        title: "Engasgo",
        description: "Manobra de Heimlich para desobstrução",
        content:
          "Se a pessoa tosse forte e fala, incentive a tossir e observe. Se não tosse, não fala ou não respira, é grave: ligue 192 (viva-voz) e aja.\n\nAdulto/criança maior de 1 ano:\n1. Incline a pessoa para frente e dê até 5 tapas firmes nas costas, entre os ombros\n2. Atrás dela, punho entre o umbigo e a boca do estômago, puxe rápido para dentro e para cima até 5 vezes\n3. Alterne tapas e compressões até sair, respirar ou o socorro chegar\n4. Gestante no fim da gravidez ou pessoa obesa: compressões no meio do peito\n\nBebê menor de 1 ano:\n• De bruços no antebraço, cabeça mais baixa: até 5 tapas entre as escápulas\n• Vire de barriga para cima: até 5 compressões no meio do peito; alterne\n\nNão dê água nem coloque o dedo na boca às cegas. Se desmaiar, ligue 192 e inicie compressões no peito seguindo o atendente.",
        icon: <AlertTriangle className="w-5 h-5" />,
        category: "primeiros-socorros" as Category,
      },
      {
        id: "4",
        title: "Desmaio",
        description: "Como agir quando alguém desmaia",
        content:
          "1. Chame a pessoa e veja se respira normalmente\n2. Se não respira normalmente, ligue 192 e inicie compressões no peito\n3. Se respira, deite de costas, eleve as pernas cerca de 30 cm (se não houver lesão) e afrouxe roupas apertadas\n4. Se vomitar ou não acordar, vire de lado (posição lateral de segurança)\n5. Ao acordar, mantenha deitada alguns minutos e levante devagar\n\nNão dê água, comida ou remédio enquanto estiver inconsciente.\n\nLigue 192 se:\n• Não acordar em 1 minuto\n• Dor no peito, falta de ar, convulsão ou ferimento na cabeça\n• Desmaiou durante exercício ou deitada",
        icon: <Activity className="w-5 h-5" />,
        category: "primeiros-socorros" as Category,
      },
    ],
  },
  "doencas-comuns": {
    title: "Doenças Comuns",
    icon: <Stethoscope className="w-6 h-6" />,
    color: "bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
    description: "Sintomas e cuidados para doenças frequentes",
    tips: [
      {
        id: "5",
        title: "Resfriado Comum",
        description: "Sintomas e cuidados básicos",
        content:
          "Sintomas:\n• Coriza e congestão nasal\n• Espirros frequentes\n• Dor de garganta leve\n• Tosse seca\n• Mal-estar geral\n\nCuidados:\n1. Descanse bastante\n2. Beba muitos líquidos\n3. Use soro fisiológico no nariz\n4. Mantenha ambiente umidificado\n5. Procure médico se sintomas piorarem\n\nDuração: 7-10 dias normalmente",
        icon: <Droplets className="w-5 h-5" />,
        category: "doencas-comuns" as Category,
      },
      {
        id: "6",
        title: "Dor de Cabeça",
        description: "Alívio para dores de cabeça tensionais",
        content:
          "Alívio:\n1. Descanse em ambiente calmo; compressa fria ou morna pode ajudar\n2. Beba água e evite excesso de cafeína e álcool\n3. Remédio para dor só conforme orientação/bula, sem exagerar na frequência\n\nProcure emergência se:\n• Dor súbita, a pior da vida, ou após batida na cabeça\n• Fraqueza, fala enrolada, visão alterada, confusão ou desmaio\n• Febre com rigidez no pescoço ou manchas na pele\n• Dor que piora muito ou muda de padrão",
        icon: <Brain className="w-5 h-5" />,
        category: "doencas-comuns" as Category,
      },
      {
        id: "7",
        title: "Gripe",
        description: "Diferenças da gripe comum e cuidados",
        content:
          "Sintomas: febre, tosse, dor de garganta, dores no corpo e cansaço.\n\nCuidados:\n1. Repouse e beba líquidos\n2. Evite contato próximo, use máscara perto de outras pessoas e ventile o ambiente\n3. Remédio só conforme orientação; antibiótico não trata vírus\n4. Grupos de risco devem procurar atendimento cedo (idosos, gestantes, crianças pequenas, doenças crônicas)\n\nPrevenção:\n• Vacina da gripe todo ano para grupos indicados\n• Higiene das mãos e etiqueta da tosse\n\nProcure atendimento se falta de ar, dor no peito, confusão ou piora após melhora.",
        icon: <Thermometer className="w-5 h-5" />,
        category: "doencas-comuns" as Category,
      },
    ],
  },
  "saude-mental": {
    title: "Saúde Mental",
    icon: <Brain className="w-6 h-6" />,
    color: "bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400",
    description: "Cuidados com o bem-estar emocional",
    tips: [
      {
        id: "8",
        title: "Técnicas de Respiração",
        description: "Exercícios para reduzir ansiedade",
        content:
          "Respiração 4-4-6:\n1. Inspire lentamente pelo nariz por 4 segundos\n2. Segure a respiração por 4 segundos\n3. Expire pela boca por 6 segundos\n4. Repita 5-10 vezes\n5. Pratique diariamente\n\nBenefícios:\n• Reduz ansiedade\n• Melhora o foco\n• Diminui o estresse\n• Promove relaxamento\n\nDica: Pratique em momentos de calma para facilitar o uso em crises.",
        icon: <Wind className="w-5 h-5" />,
        category: "saude-mental" as Category,
      },
      {
        id: "9",
        title: "Gerenciamento do Estresse",
        description: "Estratégias para lidar com o estresse diário",
        content:
          "Identificação:\n1. Reconheça os sinais de estresse\n2. Identifique os fatores desencadeantes\n3. Observe padrões de comportamento\n\nEstratégias de enfrentamento:\n1. Pratique exercícios regulares\n2. Mantenha rotina de sono adequada\n3. Converse com pessoas de confiança\n4. Pratique mindfulness\n5. Busque ajuda profissional quando necessário\n\nTécnicas rápidas:\n• Respiração profunda\n• Caminhada de 10 minutos\n• Música relaxante",
        icon: <Heart className="w-5 h-5" />,
        category: "saude-mental" as Category,
      },
      {
        id: "10",
        title: "Ansiedade",
        description: "Como reconhecer e lidar com crises de ansiedade",
        content:
          "Durante uma crise:\n1. Respire devagar: inspire, segure um pouco e expire mais devagar\n2. Nomeie 5 coisas que vê, 4 que ouve, 3 que sente no corpo\n3. Sente-se, afrouxe roupas e peça companhia de alguém de confiança\n4. Dor no peito, falta de ar intensa ou desmaio também podem ser emergência: ligue 192\n\nAjuda emocional gratuita e sigilosa, 24h: CVV 188.\nSe houver pensamento de se ferir, ligue 188 ou 192 e não fique sozinho(a).\n\nPrevenção:\n• Sono regular, exercícios, menos cafeína/álcool\n• Procure UBS/CAPS ou profissional se a ansiedade atrapalha a rotina",
        icon: <Activity className="w-5 h-5" />,
        category: "saude-mental" as Category,
      },
    ],
  },
  prevencao: {
    title: "Prevenção",
    icon: <Shield className="w-6 h-6" />,
    color: "bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400",
    description: "Medidas preventivas para manter a saúde",
    tips: [
      {
        id: "11",
        title: "Higiene das Mãos",
        description: "Importância da lavagem correta das mãos",
        content:
          "Quando lavar:\n• Antes das refeições\n• Após usar o banheiro\n• Ao chegar em casa\n• Após tossir ou espirrar\n• Antes de tocar o rosto\n\nComo lavar corretamente:\n1. Molhe as mãos com água limpa\n2. Aplique sabão e esfregue por 20 segundos\n3. Limpe entre os dedos e unhas\n4. Enxágue bem com água\n5. Seque com toalha limpa\n\nÁlcool gel: Use quando não há água e sabão disponíveis.",
        icon: <Droplets className="w-5 h-5" />,
        category: "prevencao" as Category,
      },
      {
        id: "12",
        title: "Vacinação",
        description: "Mantenha seu calendário vacinal em dia",
        content:
          "• Vacinas protegem você e quem não pode se vacinar\n• Confira a caderneta e os reforços na UBS; o calendário muda por idade e situação\n• Adultos: confira tétano/difteria, hepatite B, tríplice viral e febre amarela conforme histórico e região\n• Gripe anual e COVID-19 conforme grupos e campanhas vigentes\n• Gestantes e idosos têm esquemas próprios: pergunte na UBS\n\nReação leve (dor no local, febre baixa) pode ocorrer. Procure atendimento se falta de ar, inchaço de lábios/língua ou mal-estar intenso.",
        icon: <Pill className="w-5 h-5" />,
        category: "prevencao" as Category,
      },
      {
        id: "13",
        title: "Alimentação Saudável",
        description: "Dicas para uma dieta equilibrada",
        content:
          "Regra de ouro do Guia Alimentar brasileiro: prefira alimentos in natura ou minimamente processados e comida feita em casa a ultraprocessados.\n\nNo dia a dia:\n1. Base: arroz, feijão, frutas, legumes, verduras, ovos, carnes e leite\n2. Sal, açúcar e óleos em pequenas quantidades\n3. Limite processados (queijos, conservas, pães)\n4. Evite ultraprocessados (refrigerante, biscoito recheado, salgadinho, macarrão instantâneo)\n5. Água como bebida principal; coma com atenção e, se possível, em companhia",
        icon: <Heart className="w-5 h-5" />,
        category: "prevencao" as Category,
      },
    ],
  },
  "covid-19": {
    title: "COVID-19",
    icon: <Virus className="w-6 h-6" />,
    color: "bg-orange-100 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400",
    description: "Informações sobre prevenção e cuidados",
    tips: [
      {
        id: "14",
        title: "Sintomas da COVID-19",
        description: "Como identificar os sinais da doença",
        content:
          "Sintomas comuns: febre, tosse, dor de garganta, coriza, dores no corpo, cansaço e, às vezes, perda de olfato/paladar ou diarreia.\n\nO que fazer:\n1. Faça teste se disponível e evite contato próximo\n2. Repouse, beba líquidos e use máscara perto de outras pessoas\n3. Grupos de risco devem procurar atendimento cedo\n\nEmergência (192):\n• Falta de ar ou lábios/rosto azulados\n• Dor ou pressão no peito\n• Confusão, sonolência difícil de acordar",
        icon: <Thermometer className="w-5 h-5" />,
        category: "covid-19" as Category,
      },
      {
        id: "15",
        title: "Prevenção da COVID-19",
        description: "Medidas para evitar o contágio",
        content:
          "1. Mantenha vacinas em dia conforme campanhas e seu grupo\n2. Lave as mãos e cubra tosse/espirro\n3. Ventile ambientes; máscara ajuda em locais fechados/cheios e perto de pessoas doentes ou de risco\n4. Se estiver com sintomas, evite contato próximo e teste-se se possível\n5. Não compartilhe utensílios sem lavar; limpe superfícies de uso comum",
        icon: <Virus className="w-5 h-5" />,
        category: "covid-19" as Category,
      },
      {
        id: "16",
        title: "Isolamento Domiciliar",
        description: "Prazos atuais e cuidados em casa",
        content:
          "Orientação atual do Ministério da Saúde (Nota Técnica 5/2026):\n• Com sintomas, sem imunossupressão: isolar 5 dias do início dos sintomas; sair se sem febre há 24h sem antitérmico e sintomas respiratórios em remissão\n• Sem sintomas e teste positivo: 5 dias da data do exame\n• Imunocomprometido com sintomas: 10 dias, sem febre há 48h e melhora respiratória\n• Mantenha máscara e cuidados até o 10º dia\n\nEm casa: quarto ventilado, máscara ao circular, não compartilhar objetos sem lavar e monitorar sintomas. Contatos sem sintomas não precisam quarentena, mas devem manter cuidados por 10 dias.",
        icon: <HomeIcon className="w-5 h-5" />,
        category: "covid-19" as Category,
      },
    ],
  },
  "nutricao-bem-estar": {
    title: "Nutrição e Bem-Estar",
    icon: <Apple className="w-6 h-6" />,
    color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400",
    description: "Alimentação saudável e qualidade de vida",
    tips: [
      {
        id: "17",
        title: "Hidratação Adequada",
        description: "Importância da água para o organismo",
        content:
          "Não existe um número único para todos: a necessidade varia com peso, calor, exercício e saúde. Para muitos adultos, cerca de 2 litros de líquidos por dia é uma referência comum, incluindo água dos alimentos.\n\n• Beba ao longo do dia; sede, boca seca e urina escura/pouca são sinais para beber mais\n• Aumente no calor, febre, vômito/diarreia e exercício\n• Idosos e crianças desidratam mais fácil: ofereça água com frequência\n• Quem tem doença renal/cardiaca ou restrição de líquidos deve seguir orientação médica\n\nProcure atendimento se confusão, desmaio, vômitos persistentes ou quase não urina.",
        icon: <Droplets className="w-5 h-5" />,
        category: "nutricao-bem-estar" as Category,
      },
      {
        id: "18",
        title: "Alimentos Nutritivos",
        description: "Sem promessas milagrosas: o conjunto importa",
        content:
          "“Superalimento” é termo de marketing: nenhum alimento sozinho previne ou cura doenças. O que importa é o conjunto da alimentação.\n\nAlimentos nutritivos para variar o prato:\n• Feijões e lentilha: fibras e proteína\n• Frutas e verduras coloridas: vitaminas e fibras\n• Castanhas e sementes: gorduras boas (porção pequena, são calóricas)\n• Aveia e grãos integrais: fibras\n• Peixes, ovos e leite: proteína\n\nCuidado: castanha-do-pará em excesso pode dar selênio demais; açaí com xarope/açúcar vira sobremesa calórica.",
        icon: <Apple className="w-5 h-5" />,
        category: "nutricao-bem-estar" as Category,
      },
    ],
  },
  "atividade-fisica": {
    title: "Atividade Física",
    icon: <Dumbbell className="w-6 h-6" />,
    color: "bg-cyan-100 text-cyan-600 dark:bg-cyan-900/20 dark:text-cyan-400",
    description: "Exercícios e movimento para saúde",
    tips: [
      {
        id: "19",
        title: "Exercícios em Casa",
        description: "Rotina básica sem equipamentos",
        content:
          "Meta OMS para adultos: 150–300 min/semana de atividade moderada (ou 75–150 vigorosa) + força em 2+ dias. Comece abaixo disso e avance aos poucos.\n\nExemplo simples, 2–3x/semana:\n1. Aquecimento 5 min (marcha no lugar, mobilidade)\n2. Agachamento na cadeira, flexão na parede, ponte e prancha curta — séries confortáveis, sem dor\n3. Caminhada nos outros dias\n4. Alongamento leve ao final\n\nPare e procure atendimento se dor no peito, falta de ar intensa, tontura ou dor articular forte. Doença crônica ou muito tempo parado(a): converse com profissional de saúde.",
        icon: <Activity className="w-5 h-5" />,
        category: "atividade-fisica" as Category,
      },
      {
        id: "20",
        title: "Caminhada Saudável",
        description: "Benefícios e dicas para caminhar",
        content:
          "Caminhar conta como atividade moderada quando acelera a respiração, mas ainda dá para conversar.\n\n1. Comece com 10–15 minutos e aumente aos poucos\n2. Meta de longo prazo: somar 150–300 min/semana de atividade moderada (OMS)\n3. Calçado confortável, água e protetor solar\n4. Horários frescos e locais seguros/iluminados\n5. Idosos: some força e equilíbrio 3x/semana para prevenir quedas\n\nPare se dor no peito, falta de ar intensa ou tontura.",
        icon: <Heart className="w-5 h-5 text-black" />,
        category: "atividade-fisica" as Category,
      },
    ],
  },
  "saude-mulher": {
    title: "Saúde da Mulher",
    icon: <Heart className="w-6 h-6 text-pink-500 dark:text-pink-400" />,
    color: "bg-pink-100 text-pink-600 dark:bg-pink-900/20 dark:text-pink-400",
    description: "Cuidados específicos da saúde feminina",
    tips: [
      {
        id: "21",
        title: "Conscientização das Mamas",
        description: "Conhecer suas mamas e perceber mudanças",
        content:
          "O INCA não recomenda o autoexame mensal com técnica e dia fixos como rastreamento: ele não reduz mortes e pode dar falsa segurança. O recomendado é a conscientização das mamas: conhecer o que é normal para você e perceber mudanças no dia a dia, sem ritual obrigatório.\n\nProcure atendimento se notar:\n• Caroço persistente na mama ou axila\n• Retração ou mudança na pele/formato\n• Secreção espontânea pelo mamilo, sobretudo com sangue\n• Vermelhidão, ferida ou dor persistente\n\nMamografia de rastreamento no SUS: em geral 50–69 anos, a cada 2 anos; outras idades conforme orientação e risco. Alteração percebida não espera a próxima mamografia.",
        icon: <Heart className="w-5 h-5 text-pink-500 dark:text-pink-400" />,
        category: "saude-mulher" as Category,
      },
      {
        id: "22",
        title: "Cuidados na Gravidez",
        description: "Dicas essenciais para gestantes",
        content:
          "1. Inicie o pré-natal assim que suspeitar de gravidez e não falte às consultas/exames\n2. Ácido fólico e ferro só na dose orientada no pré-natal\n3. Vacinas da gestante conforme calendário; pergunte na UBS\n4. Nada de álcool/cigarro; remédios e chás só com orientação\n5. Alimentação variada, higiene dos alimentos e atividade física conforme orientação\n\nProcure atendimento rápido se:\n• Sangramento, perda de líquido ou dor forte\n• Febre, vômitos que impedem comer/beber ou desmaio\n• Dor de cabeça forte, visão alterada, inchaço súbito ou pressão alta\n• Bebê mexendo bem menos que o habitual",
        icon: <Baby className="w-5 h-5" />,
        category: "saude-mulher" as Category,
      },
    ],
  },
  "saude-crianca": {
    title: "Saúde da Criança",
    icon: <Baby className="w-6 h-6" />,
    color: "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400",
    description: "Cuidados pediátricos essenciais",
    tips: [
      {
        id: "23",
        title: "Febre em Crianças",
        description: "Como medir e quando se preocupar",
        content:
          "Febre é sinal, não doença. Na axila, 37,5°C ou mais é febre (SBP). O estado da criança importa mais que o número.\n\n1. Termômetro digital na axila seca, até apitar\n2. Líquidos, roupa leve e ambiente arejado\n3. Antitérmico só se houver desconforto, na dose pelo peso orientada pelo pediatra; não alterne remédios nem use AAS\n4. Banho só morno e se der conforto; nada de água fria, gelo ou álcool na pele\n\nAtendimento imediato se:\n• Bebê menor de 3 meses com febre\n• Sonolência difícil de acordar, manchas roxas, falta de ar, convulsão\n• Não bebe, urina pouco, vômitos persistentes ou febre por mais de 48–72h",
        icon: <Thermometer className="w-5 h-5" />,
        category: "saude-crianca" as Category,
      },
      {
        id: "24",
        title: "Vacinação Infantil",
        description: "Importância do calendário vacinal",
        content:
          "Siga a caderneta e o Calendário Nacional de Vacinação; esquemas mudam e a UBS confirma o que falta.\n\nExemplos do calendário atual:\n• Ao nascer: BCG e hepatite B\n• 2, 4 e 6 meses: pentavalente e VIP (pólio injetável); rotavírus aos 2 e 4; pneumocócica aos 2, 4 e reforço aos 12\n• 3 e 5 meses: meningocócica C; aos 12 meses, meningocócica ACWY e tríplice viral\n• A partir de 6 meses: gripe anual na faixa indicada; febre amarela e hepatite A conforme calendário/região\n\nApós vacina: dor local e febre leve podem ocorrer. Procure atendimento se falta de ar, inchaço de lábios/língua, convulsão ou febre alta persistente. Atrasou? Vá à UBS, não recomece do zero.",
        icon: <Pill className="w-5 h-5" />,
        category: "saude-crianca" as Category,
      },
    ],
  },
  "saude-idoso": {
    title: "Saúde do Idoso",
    icon: <Users className="w-6 h-6" />,
    color: "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400",
    description: "Cuidados especiais para terceira idade",
    tips: [
      {
        id: "25",
        title: "Prevenção de Quedas",
        description: "Como tornar o ambiente mais seguro",
        content:
          "1. Casa: boa iluminação, caminhos livres, retire tapetes soltos/fios, barras no banheiro e corrimão\n2. Calçado firme e fechado; óculos e audição em dia\n3. Força e equilíbrio 3x/semana, conforme orientação\n4. Levante devagar da cama/cadeira; tontura pode vir de remédios e pressão\n5. Revise remédios com a equipe de saúde; não pare por conta própria\n\nApós queda: não levante correndo. Peça ajuda e procure avaliação se dor, batida na cabeça, uso de anticoagulante ou não consegue apoiar o peso.",
        icon: <Shield className="w-5 h-5" />,
        category: "saude-idoso" as Category,
      },
      {
        id: "26",
        title: "Medicação Segura",
        description: "Uso correto de medicamentos",
        content:
          "Uso de 5 ou mais remédios (polifarmácia) exige revisão regular: aumenta risco de interações, quedas e confusão.\n\n1. Lista única e atualizada de tudo: remédios, chás, vitaminas e suplementos — leve a toda consulta\n2. Guarde nas embalagens originais, longe de calor/umidade e de crianças\n3. Alarme/organizador ajuda, mas confira nome e dose antes de tomar\n4. Nunca pare, troque dose ou use remédio de outra pessoa por conta própria\n5. Informe a equipe sobre sonolência, tontura, confusão ou quedas após remédio novo\n\nDose errada/dupla ou mal-estar intenso: Disque-Intoxicação 0800 722 6001 ou 192.",
        icon: <Pill className="w-5 h-5" />,
        category: "saude-idoso" as Category,
      },
    ],
  },
}

// Helper function to get all tips
export const getAllTips = () => {
  return Object.values(healthData).flatMap((category) => category.tips)
}

// Helper function to get tips by category
export const getTipsByCategory = (categoryKey: Category) => {
  return healthData[categoryKey]?.tips || []
}

// Helper function to search tips
export const searchTips = (query: string) => {
  const allTips = getAllTips()
  return allTips.filter(
    (tip) =>
      tip.title.toLowerCase().includes(query.toLowerCase()) ||
      tip.description.toLowerCase().includes(query.toLowerCase()) ||
      tip.content.toLowerCase().includes(query.toLowerCase()),
  )
}
