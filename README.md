# 💱 Currency Converter

Um conversor de moedas simples, rápido e responsivo desenvolvido em
**JavaScript**, utilizando a **AwesomeAPI** para obter cotações
atualizadas de Dólar (USD), Euro (EUR) e Libra Esterlina (GBP) em
relação ao Real Brasileiro (BRL).

------------------------------------------------------------------------

## 🚀 Funcionalidades

-   Consulta automática das cotações de **USD**, **EUR** e **GBP** via
    API.
-   Conversão instantânea do valor digitado para BRL.
-   Interface simples e intuitiva.
-   Atualização automática dos valores ao carregar a página.
-   Máscara que permite apenas números no campo de entrada.
-   Exibição formatada em Real (R\$).

------------------------------------------------------------------------

## 🛠️ Tecnologias Utilizadas

-   **HTML5**
-   **CSS3**
-   **JavaScript (ES6+)**
-   **AwesomeAPI**\
    Endpoint:
    `https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,GBP-BRL`

------------------------------------------------------------------------

## 📦 Como Executar o Projeto

1.  Faça o clone deste repositório:

    ``` bash
    git clone git@github.com:GustavoLaureth/currency-converter.git
    ```

2.  Acesse a pasta do projeto:

    ``` bash
    cd currency-converter
    ```

3.  Abra o arquivo `index.html` no navegador.

> Não é necessário instalar dependências. O projeto funciona 100% no
> lado do cliente.

------------------------------------------------------------------------

## 🔄 Atualização das Cotações

As variáveis globais `USD`, `EUR` e `GBP` são atualizadas
automaticamente na função:

``` js
async function getCurrencies() {
    const url = "https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,GBP-BRL";
    const response = await fetch(url);
    const data = await response.json();

    USD = Number(data.USDBRL.bid);
    EUR = Number(data.EURBRL.bid);
    GBP = Number(data.GBPBRL.bid);
}
```

------------------------------------------------------------------------

## 📁 Estrutura de Arquivos

    /
    ├── index.html
    ├── style.css
    ├── script.js
    └── README.md

------------------------------------------------------------------------

## 📸 Preview (opcional)

<img width="2940" height="1846" alt="image" src="https://github.com/user-attachments/assets/5a73b97d-2efa-4e39-8bb1-a0516d8a3d1a" />

------------------------------------------------------------------------

## 🧑‍💻 Autor

**Gustavo Laureth**\
Desenvolvedor Front-End & estudante de Análise e Desenvolvimento de
Sistemas.

------------------------------------------------------------------------

## 📄 Licença

Este projeto está sob a licença **MIT** --- fique à vontade para usar e
modificar.
