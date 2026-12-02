/** 10 frases por classificação. */
export const PHRASES = {
  'ABAIXO DA MÉDIA': [
    'Cada quilômetro é uma oportunidade de recomeçar. Não importa o ritmo, o importante é não desistir!',
    'Ainda existe um caminho pela frente, e cada passo pode mudar sua história. Continue!',
    'Não deixe o resultado de hoje definir sua conquista de amanhã. Levante, calce o tênis e siga em frente!',
    'A constância vence a pressa. Respeite seu tempo, ajuste seu ritmo e continue acreditando!',
    'Grandes conquistas não acontecem de uma vez. Elas são construídas com pequenos passos todos os dias!',
    'O desafio ainda não terminou! Transforme cada oportunidade em movimento e cada movimento em evolução.',
    'Não se preocupe com a distância que falta, concentre-se no próximo quilômetro. Você é capaz!',
    'O importante não é nunca diminuir o ritmo, mas encontrar forças para continuar quando ele diminui.',
    'Sua meta continua esperando por você. Reorganize sua rotina, recupere o foco e não desista agora!',
    'Todo campeão já enfrentou dias difíceis. A diferença está em decidir continuar mesmo quando não é fácil!',
  ],
  'NA MÉDIA': [
    'Você está no caminho certo! Continue mantendo a disciplina, porque cada passo está aproximando você da conquista!',
    'O segredo está na constância. Continue fazendo hoje o que aproxima você do seu objetivo amanhã!',
    'Seu esforço está construindo resultados. Mantenha o ritmo e confie no processo!',
    'Um quilômetro de cada vez, um treino de cada vez. A sua conquista está sendo construída!',
    'Você encontrou seu ritmo! Agora é manter o foco e seguir firme até a linha de chegada!',
    'A evolução acontece quando a dedicação se transforma em hábito. Continue assim!',
    'Não é sobre correr todos os dias mais rápido, mas sobre continuar avançando com determinação!',
    'Seu compromisso está fazendo a diferença. Continue firme, pois você está mais perto do que imagina!',
    'Disciplina é continuar mesmo quando a motivação diminui. Você está provando que consegue!',
    'O caminho está sendo bem percorrido. Mantenha sua consistência e transforme esforço em conquista!',
  ],
  'ACIMA DA MÉDIA': [
    'Você está superando suas próprias expectativas! Continue mostrando a força da sua determinação!',
    'Seu desempenho é resultado de disciplina e compromisso. Você está fazendo acontecer!',
    'Enquanto muitos esperam o momento ideal, você está construindo sua conquista. Parabéns!',
    'Seu ritmo está impressionante! Continue avançando, sem esquecer de respeitar seus limites!',
    'Você não está apenas cumprindo uma meta, está mostrando até onde sua dedicação pode levar!',
    'Cada treino está deixando sua marca. Continue transformando quilômetros em grandes conquistas!',
    'Seu esforço está falando mais alto que qualquer desculpa. Continue nessa jornada!',
    'Você está acima do esperado, mas ainda pode ir além. Mantenha os pés no chão e a determinação lá em cima!',
    'A diferença está na atitude, e você está demonstrando isso a cada quilômetro percorrido!',
    'Você está construindo uma história de superação. Continue firme, porque a linha de chegada está cada vez mais próxima!',
  ],
};

export function pickPhrase(classification) {
  const list = PHRASES[classification] || PHRASES['NA MÉDIA'];
  return list[Math.floor(Math.random() * list.length)];
}
