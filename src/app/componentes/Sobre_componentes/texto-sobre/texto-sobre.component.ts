import { Component } from '@angular/core';
import { BotaoPadraoComponent } from '../../componentesSmall/botao-padrao/botao-padrao.component';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-texto-sobre',
    imports: [BotaoPadraoComponent, CommonModule],
    templateUrl: './texto-sobre.component.html',
    styleUrl: 'texto-sobre.component.scss',
})
export class TextoSobreComponent {
    botaoAtivo: number | null = null;

    ativarBotao(valor: number) {
        if (this.botaoAtivo === valor) {
            this.botaoAtivo = null;
        } else {
            this.botaoAtivo = valor;
        }
    }
}
