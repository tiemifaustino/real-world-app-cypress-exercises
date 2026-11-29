**Exercício: Criação de Casos de Teste para a Feature "Visualizar Histórico de Transações"**

**1. Caso de Teste: Visualizar histórico de transações com sucesso.**

- Descrição: Verifique se é possível visualizar o histórico de transações de um usuário com suas transações anteriores exibidas corretamente.

**2. Caso de Teste: Tentar visualizar o histórico de transações de um usuário sem transações anteriores.**

- Descrição: Garanta que o sistema exiba uma mensagem indicando que o usuário não possui transações anteriores caso tente visualizar o histórico sem transações registradas.

<br>

# Casos de Teste

| CT-08                    | Visualizar histórico de transações com sucesso                                                                                                                                                                                                                                                                                    |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Pré-condições**        | 1. O usuário está autenticado no sistema.<br>2. O usuário possui transações anteriores registradas (enviadas e/ou recebidas).                                                                                                                                                                                                     |
| **Passo a passo**        | 1. Verificar se a tela inicial (`Home`) está sendo exibida após a autenticação.<br>2. Verificar se as abas `Everyone`, `Friends` e `Mine` estão sendo exibidas na tela de transações.<br>3. Clicar na aba `Mine` para visualizar o histórico de transações do próprio usuário.<br>4. Rolar a lista de transações exibida na tela. |
| **Resultado esperado**   | 1. A aba `Mine` é selecionada e destacada.<br>2. A lista com as transações anteriores do usuário é exibida.<br>3. Cada transação exibe o nome do remetente e do destinatário, a ação feita, a descrição (nota) e o valor.<br>4. Somente transações das quais o usuário participou (enviou ou recebeu) são exibidas.               |
| **Resultado encontrado** | Conforme o esperado.                                                                                                                                                                                                                                                                                                              |
| **Status**               | ✅ Passou                                                                                                                                                                                                                                                                                                                         |
| **Suíte de teste**       | Tela de transações                                                                                                                                                                                                                                                                                                                |
| **Ambiente de teste**    | Web - Google Chrome 156.0.8078.80 (64 bits) - Windows 11                                                                                                                                                                                                                                                                          |

<br>

| CT-09                    | Visualizar histórico de transações de um usuário sem transações anteriores                                                                                                                                                                                                                                                                    |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Pré-condições**        | 1. O usuário está autenticado no sistema.<br>2. O usuário não possui nenhuma transação registrada (nem enviada, nem recebida).                                                                                                                                                                                                                |
| **Passo a passo**        | 1. Verificar se a tela inicial (`Home`) está sendo exibida após a autenticação.<br>2. Verificar se as abas `Everyone`, `Friends` e `Mine` estão sendo exibidas na tela de transações.<br>3. Clicar na aba `Mine` para visualizar o histórico de transações do próprio usuário.                                                                |
| **Resultado esperado**   | 1. A aba `Mine` é selecionada e destacada.<br>2. Nenhuma transação é listada.<br>3. Uma mensagem informando que o usuário não possui transações é exibida, centralizada na tela (por exemplo, `No Transactions`).<br>4. Um botão ou chamada para criar uma nova transação, como o botão `Create A Transaction`, é exibido abaixo da mensagem. |
| **Resultado encontrado** | Conforme o esperado.                                                                                                                                                                                                                                                                                                                          |
| **Status**               | ✅ Passou                                                                                                                                                                                                                                                                                                                                     |
| **Suíte de teste**       | Tela de transações                                                                                                                                                                                                                                                                                                                            |
| **Ambiente de teste**    | Web - Google Chrome 156.0.8078.80 (64 bits) - Windows 11                                                                                                                                                                                                                                                                                      |

<br>
