# E-Ticket - Sistema de Venda de Ingressos 🎫

Um sistema dinâmico de compra e validação de ingressos desenvolvido em JavaScript puro (Vanilla JS). O projeto simula uma bilheteria online com regras de negócio integradas para controle rigoroso de estoque em tempo real.

## 🚀 Funcionalidades

- **Seleção de Setores:** Permite escolher entre três categorias de ingressos: Pista, Cadeira Superior e Cadeira Inferior.
- **Validação de Estoque (Regra de Negócio):** O sistema impede compras que excedam a quantidade disponível de cada setor, evitando estoques negativos.
- **Feedback ao Usuário:** Exibe alertas interativos caso o setor esteja esgotado ou a quantidade solicitada seja indisponível.
- **Atualização Dinâmica (DOM):** Atualiza os valores na tela instantaneamente após cada compra bem-sucedida e limpa os campos para a próxima operação.

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estruturação semântica da interface da bilheteria.
- **CSS3:** Design moderno, responsivo e estilização visual dos cartões de ingressos.
- **JavaScript (ES6):** Manipulação de eventos do DOM, conversão de tipos (`parseInt`) e lógica condicional aninhada para controle de fluxo.

## 🧠 Lógica de Desenvolvimento

O maior desafio técnico do projeto foi garantir a integridade do estoque. A lógica foi estruturada utilizando verificações condicionais (`if/else`) que barram a execução da compra **antes** que qualquer subtração ocorra na memória do sistema:

1. Captura o tipo e a quantidade do ingresso desejado.
2. Compara matematicamente se `quantidade Solicitada > estoque Disponível`.
3. Se verdadeiro, o fluxo é interrompido e um alerta é exibido.
4. Se falso, a subtração é realizada e o HTML é atualizado com o novo saldo.

---
Desenvolvido por [Reynaldo Henrique](https://github.com/reynaldohenrique150-crypto) 🚀
