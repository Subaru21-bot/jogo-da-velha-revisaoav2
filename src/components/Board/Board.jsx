import { useState } from 'react';
import Square from '../Square/Square';
import './Board.css';

function Board() {
    const [casas, setCasas] = useState([
        null, null, null,
        null, null, null,
        null, null, null
    ]);


    const [jogadorAtual, setJogadorAtual] = useState('X');
    const [vencedor, setVencedor] = useState(null);
    const [mensagem, setMensagem] = useState('Vez do jogador X');

    function handleSquareClick(index) {

        if (vencedor !== null) {
            return;
        }

        if (casas[index] !== null) {
            return;
        }

        const novasCasas = casas.slice();
        novasCasas[index] = jogadorAtual;
        setCasas(novasCasas);

        const resultado = verificarVencedor(novasCasas);

        if (resultado) {
            setVencedor(resultado);
            setMensagem(`O jogador ${resultado} venceu!`);
            return;
        }

        const empate = novasCasas.every(casa => casa !== null);

        if (empate) {
            setMensagem('Empate! O jogo terminou sem vencedores.');
            return;
        }

        setJogadorAtual(jogadorAtual === 'X' ? 'O' : 'X');
    }

    function reiniciarJogo() {
        setCasas([
            null, null, null,
            null, null, null,
            null, null, null
        ]);
        setJogadorAtual('X');
        setVencedor(null);
    }

    return (
        <div className="game">
            <div className="board">
                {casas.map((casa, index) => {
                    return (
                        <Square
                            key={index}
                            value={casa}
                            onSquareClick={() => handleSquareClick(index)}
                        />
                    );
                })}
                </div>
                <button className="restart-button" onClick={reiniciarJogo}>
                    Novo Jogo
                </button>
        </div>
    );
}

function verificarVencedor(casas) {
    const combinacoesVencedoras = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    for (let i = 0; i < combinacoesVencedoras.length; i++) {
        const combinacao = combinacoesVencedoras[i];

        const a = casas[combinacao[0]];
        const b = casas[combinacao[1]];
        const c = casas[combinacao[2]];

        if (a && a === b && a === c) {
            return a;
        }
     }

    return null;
}

export default Board;