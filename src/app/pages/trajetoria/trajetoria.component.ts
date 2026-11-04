import { Component } from '@angular/core';

type EtapaTrajetoria = 'Início' | 'Upgrade' | 'Andamento' | 'Fim';

@Component({
    selector: 'app-trajetoria',
    standalone: true,
    templateUrl: './trajetoria.component.html',
    styleUrl: './trajetoria.component.scss',
})
export class TrajetoriaComponent {
    readonly trajetoriaItens: {
        ano: string;
        local: string;
        etapa: EtapaTrajetoria;
        titulo: string;
        descricao: string;
        tipo: 'work' | 'education';
    }[] = [
        {
            ano: 'Ago - 2021',
            local: 'Boulevard Shopping',
            etapa: 'Início',
            titulo: 'Auxiliar Administrativo',
            descricao:
                'Responsável por auxiliar nas atividades administrativas, incluindo organização de documentos, atendimento a clientes e suporte às operações diárias do contas a pagar.',
            tipo: 'work',
        },
        {
            ano: 'Jan - 2022',
            local: 'Newton Paiva',
            etapa: 'Início',
            titulo: 'Análise e Desenvolvimento de Sistemas',
            descricao:
                'Faculdade de Tecnologia, onde adquiri conhecimentos em programação, desenvolvimento de software e análise de sistemas.',
            tipo: 'education',
        },
        {
            ano: 'fev - 2022',
            local: 'Boulevard Shopping',
            etapa: 'Fim',
            titulo: 'Auxiliar Administrativo',
            descricao:
                'Finalizei o trabalho no Boulevard em busca de novas oportunidades na minha área de atuação.',
            tipo: 'work',
        },
        {
            ano: 'maio - 2023',
            local: 'Xeff',
            etapa: 'Início',
            titulo: 'Estágio em Desenvolvimento Full-Stack',
            descricao:
                'Inicio do estágio na Xeff, onde estou aplicando meus conhecimentos em desenvolvimento de software e contribuindo para um projeto ERP para uma praça de alimentação.',
            tipo: 'work',
        },
        {
            ano: 'abr - 2024',
            local: 'Xeff',
            etapa: 'Fim',
            titulo: 'Estágio em Desenvolvimento Full-Stack',
            descricao:
                'Finalizei o estágio na Xeff, onde apliquei meus conhecimentos em desenvolvimento de software e contribuí para um projeto ERP para uma praça de alimentação.',
            tipo: 'work',
        },
        {
            ano: 'abr - 2024',
            local: 'Localiza',
            etapa: 'Início',
            titulo: 'Analista de Suporte de TI',
            descricao:
                'Inicio na Localiza, onde atuei como Analista de Suporte de TI no setor de Gestão de Ativos terceirizado pela empresa Algar Tech.',
            tipo: 'work',
        },
        {
            ano: 'Jul - 2024',
            local: 'Newton Paiva',
            etapa: 'Fim',
            titulo: 'Análise e Desenvolvimento de Sistemas',
            descricao:
                'Finalizei minha graduação em Análise e Desenvolvimento de Sistemas, adquirindo conhecimentos avançados em programação, desenvolvimento de software e análise de sistemas.',
            tipo: 'education',
        },
        {
            ano: 'Out - 2024',
            local: 'Localiza',
            etapa: 'Upgrade',
            titulo: 'Analista de Infraestrutura de TI - I',
            descricao:
                'Após a saida da Algar Tech, fui indicado para a nova parceira da Localiza - DXC Technology para a vaga de Analista de Infraestrutura de TI',
            tipo: 'work',
        },
        {
            ano: 'jan - 2026',
            local: 'Localiza',
            etapa: 'Upgrade',
            titulo: 'Analista de Infraestrutura de TI - II',
            descricao:
                'Depois de um período de experiência, fui promovido para a vaga de Analista de Infraestrutura de TI - II',
            tipo: 'work',
        },
        {
            ano: 'mar - 2026',
            local: 'Wyden - Newton Paiva',
            etapa: 'Início',
            titulo: 'Desenvolvimento Full-Stack',
            descricao:
                'Inicio da pós-graduação em Desenvolvimento Full-Stack, na mesma faculdade que fiz minha graduação, porém ela foi comprada pela Wyden.',
            tipo: 'work',
        },
        {
            ano: 'set - 2026',
            local: 'Localiza',
            etapa: 'Fim',
            titulo: 'Analista de Infraestrutura de TI - II',
            descricao:
                'Finalizei minha experiência na Localiza, buscando novas oportunidades de crescimento e desenvolvimento profissional.',
            tipo: 'work',
        },
        {
            ano: 'Previsão - 2027',
            local: 'Wyden - Newton Paiva',
            etapa: 'Andamento',
            titulo: 'Desenvolvimento Full-Stack',
            descricao:
                'Ainda estou cursando a pós-graduação em Desenvolvimento Full-Stack, adquirindo conhecimentos avançados em programação, desenvolvimento de software e análise de sistemas.',
            tipo: 'work',
        },
        {
            ano: 'Previsão - 2027',
            local: 'Mira Studio',
            etapa: 'Andamento',
            titulo: 'Freela Marketing Digital e Desenvolvimento Web',
            descricao:
                'Realizo serviços de Ediçao de vídeos, criação de sites e aplicaçao de sistemas ERPs e CRMs para clientes, aplicando meus conhecimentos em desenvolvimento de software e marketing digital.',
            tipo: 'work',
        },
    ];
}
