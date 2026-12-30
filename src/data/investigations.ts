// Source of truth: github.com/eduardoklein/soc-lab-wazuh. IDs, levels, times and logs must match it.
import type { L } from '../i18n';

export type W = 'who' | 'what' | 'when' | 'where' | 'why';
export const wLabels: Record<W, L> = {
  who: ['Quem', 'Who'],
  what: ['O quê', 'What'],
  when: ['Quando', 'When'],
  where: ['Onde', 'Where'],
  why: ['Por quê', 'Why'],
};

export interface Case {
  id: string;
  title: L;
  severity: 'medium' | 'low';
  date: string;
  rules: { id: number; level: number }[];
  techniques: string[];
  logLabel: L;
  /** Log line split so each highlighted part answers one W. */
  log: (string | [W, string])[][];
  ws: Record<W, L>;
  actions: L[];
  quiz: { options: L[]; answer: number; reason: L };
  open: L[];
  shots: string[];
}

export const techniqueNames: Record<string, string> = {
  'T1548.003': 'Sudo and Sudo Caching',
  T1110: 'Brute Force',
  'T1110.001': 'Password Guessing',
  'T1021.004': 'SSH',
};

export const cases: Case[] = [
  {
    id: 'caso-01',
    title: ['Três falhas de sudo', 'Three failed sudo attempts'],
    severity: 'medium',
    date: '2026-12-03',
    rules: [{ id: 5404, level: 10 }, { id: 5403, level: 4 }],
    techniques: ['T1548.003'],
    logLabel: ['full_log do alerta 5404', 'full_log of alert 5404'],
    log: [[
      ['when', '2026-12-03 15:47:01.203362-0300'], ' ', ['where', 'localhost'], ' sudo[51720]: ',
      ['who', 'eduardoklein'], ' : ', ['what', '3 incorrect password attempts'], ' ; ', ['where', 'TTY=ttys003'],
      ' ; PWD=/Users/eduardoklein ; ', ['who', 'USER=root'], ' ; ', ['what', 'COMMAND=/usr/bin/true'],
    ]],
    ws: {
      who: ['Usuário eduardoklein, com alvo root', 'User eduardoklein, targeting root'],
      what: ['Três senhas erradas ao rodar /usr/bin/true com sudo', 'Three wrong passwords running /usr/bin/true with sudo'],
      when: ['2026-12-03, 15:47:01 (-0300)', '2026-12-03, 15:47:01 (-0300)'],
      where: ['Host mac-lab, unified log do macOS, terminal ttys003', 'Host mac-lab, macOS unified log, terminal ttys003'],
      why: ['Teste autorizado, em que errei a senha de propósito', 'Authorized test in which I typed the wrong password on purpose'],
    },
    actions: [
      ['Procurar outros eventos do mesmo host e usuário no período.', 'Search for other events from the same host and user around that time.'],
      ['Procurar no log bruto um sudo bem-sucedido depois das 15:47:01.', 'Check the raw log for a successful sudo after 15:47:01.'],
      ['Perguntar ao usuário por outro canal se foi ele.', 'Ask the user through another channel if it was them.'],
      ['Se não foi: bloquear a conta, trocar a senha e escalar para o Tier 2.', 'If it was not: lock the account, reset the password and escalate to Tier 2.'],
      ['Se foi: fechar como benigno e registrar o motivo.', 'If it was: close as benign and record the reason.'],
    ],
    quiz: {
      options: [
        ['Fechar o alerta, porque errar a senha é comum', 'Close the alert, because wrong passwords are common'],
        ['Procurar um sudo bem-sucedido depois das falhas', 'Look for a successful sudo after the failures'],
        ['Apagar a conta do usuário', 'Delete the user account'],
      ],
      answer: 1,
      reason: [
        'Não ver um alerta de sucesso não prova que o ataque falhou. Um sudo bem-sucedido não gerou alerta no meu lab.',
        'No success alert does not prove the attempt failed. A successful sudo raised no alert in my lab.',
      ],
    },
    open: [
      ['A ligação do alerta 5403 com o teste é por horário. É uma inferência.', 'I link alert 5403 to the test by time only. It is an inference.'],
      ['A rule 5403 já tinha disparado às 15:35:05. Não investiguei.', 'Rule 5403 had already fired at 15:35:05. I did not investigate it.'],
    ],
    shots: ['inv-01-alerts-list.png', 'inv-01-rule-5404-a.png'],
  },
  {
    id: 'caso-02',
    title: ['Mudança nas portas abertas', 'Listening ports changed'],
    severity: 'low',
    date: '2026-12-03',
    rules: [{ id: 533, level: 7 }],
    techniques: [],
    logLabel: ['Diferença entre previous_log e full_log (alerta 2)', 'Diff between previous_log and full_log (alert 2)'],
    log: [['+ ', ['what', 'tcp4'], ' ', ['where', '127.0.0.1'], '.', ['what', '9200'], ' *.*']],
    ws: {
      who: ['Nenhum usuário. O lsof mostra o processo do Docker Desktop', 'No user. lsof shows the Docker Desktop process'],
      what: ['A porta 9200 abriu e várias portas locais altas fecharam', 'Port 9200 opened and several high local ports closed'],
      when: ['2026-12-03, 15:35:05 e 15:41:30 (-0300)', '2026-12-03, 15:35:05 and 15:41:30 (-0300)'],
      where: ['Host mac-lab, netstat. A porta 9200 escuta só em 127.0.0.1', 'Host mac-lab, netstat. Port 9200 listens on 127.0.0.1 only'],
      why: ['Reinício do Docker e do Wazuh. A 9200 é do indexer', 'Docker and Wazuh restart. Port 9200 belongs to the indexer'],
    },
    actions: [
      ['Achar o dono de cada porta nova com lsof.', 'Find the owner of each new port with lsof.'],
      ['Tratar como suspeita e escalar toda porta sem dono conhecido.', 'Treat any port with an unknown owner as suspicious and escalate.'],
      ['Registrar as portas esperadas como baseline.', 'Record the expected ports as a baseline.'],
      ['Reduzir ruído de portas temporárias sem perder portas novas em *.', 'Cut noise from temporary ports and keep alerts for new ports on *.'],
    ],
    quiz: {
      options: [
        ['Ignorar, porque o level 7 é baixo', 'Ignore it, because level 7 is low'],
        ['Desligar o Docker', 'Shut Docker down'],
        ['Descobrir qual processo é dono da porta nova', 'Find which process owns the new port'],
      ],
      answer: 2,
      reason: [
        'O netstat não mostra o processo. Sem saber o dono, não dá para separar serviço esperado de backdoor.',
        'netstat does not show the process. Without the owner you cannot tell an expected service from a backdoor.',
      ],
    },
    open: [
      ['Não sei o que fechou as 26 portas locais altas do primeiro alerta.', 'I do not know what closed the 26 high local ports in the first alert.'],
      ['Não investiguei dois alertas 533 posteriores (16:47 e 17:05).', 'I did not investigate two later 533 alerts (16:47 and 17:05).'],
    ],
    shots: ['inv-02-alerts-list.png', 'inv-02-event2-a.png'],
  },
  {
    id: 'caso-03',
    title: ['Falhas de login SSH com usuário inexistente', 'Failed SSH logins with a non-existent user'],
    severity: 'medium',
    date: '2026-12-04',
    rules: [{ id: 5710, level: 5 }, { id: 5712, level: 10 }, { id: 5758, level: 8 }],
    techniques: ['T1110', 'T1110.001', 'T1021.004'],
    logLabel: ['full_log dos alertas 5712 e 5758', 'full_log of alerts 5712 and 5758'],
    log: [
      [['when', '2026-12-04 14:11:28.924913-0300'], '  ', ['where', 'localhost'], ' sshd-session[9329]: Postponed keyboard-interactive for ', ['who', 'invalid user wronguser'], ' from ', ['who', '::1 port 54221'], ' ssh2 [preauth]'],
      [['when', '2026-12-04 14:11:42.923528-0300'], '  ', ['where', 'localhost'], ' sshd-session[9329]: error: ', ['what', 'maximum authentication attempts exceeded'], ' for invalid user wronguser from ::1 port 54221 ssh2 [preauth]'],
    ],
    ws: {
      who: ['Usuário inexistente wronguser, origem ::1 (o próprio host)', 'Non-existent user wronguser, source ::1 (the host itself)'],
      what: ['Quatro autenticações falhas até o sshd fechar a conexão', 'Four failed authentications until sshd closed the connection'],
      when: ['2026-12-04, das 14:11:20 às 14:11:42 (-0300)', '2026-12-04, 14:11:20 to 14:11:42 (-0300)'],
      where: ['Host mac-lab, unified log do macOS, sshd-session[9329]', 'Host mac-lab, macOS unified log, sshd-session[9329]'],
      why: ['Teste autorizado com usuário e senhas falsos', 'Authorized test with a fake user and wrong passwords'],
    },
    actions: [
      ['Consultar o IP em threat intelligence e bloquear se for malicioso. Aqui é ::1, então não se aplica.', 'Look the IP up in threat intelligence and block it if malicious. Here it is ::1, so it does not apply.'],
      ['Procurar a rule 5715 (login SSH com sucesso) do mesmo IP depois das falhas.', 'Search for rule 5715 (successful SSH login) from the same IP after the failures.'],
      ['Escalar se houver IP externo ou login bem-sucedido.', 'Escalate on an external IP or a successful login.'],
    ],
    quiz: {
      options: [
        ['Consultar ::1 em uma base de reputação', 'Look ::1 up in a reputation database'],
        ['Procurar um login SSH bem-sucedido do mesmo IP', 'Look for a successful SSH login from the same IP'],
        ['Isolar o host imediatamente', 'Isolate the host immediately'],
      ],
      answer: 1,
      reason: [
        '::1 é o próprio host, então reputação não ajuda. O que muda a severidade é um acesso que deu certo.',
        '::1 is the host itself, so reputation does not help. A login that worked is what changes severity.',
      ],
    },
    open: [
      ['O Login Remoto abriu a porta 22 e a rule 533 não alertou. Acho que ficou ligado menos que um intervalo do netstat.', 'Remote Login opened port 22 and rule 533 did not alert. I think it was on for less than one netstat interval.'],
      ['A rule 510 marcou duas portas como ocultas às 14:07. Não investiguei.', 'Rule 510 reported two hidden ports at 14:07. I did not investigate it.'],
    ],
    shots: ['inv-03-alerts-list.png', 'inv-03-rule-5712.png'],
  },
];
