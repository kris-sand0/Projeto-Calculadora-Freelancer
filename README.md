# Calculadora de Sustentabilidade Freelancer 2026

![Calculadora Freelancer Screenshot](public/screenshot.png) 
*(Nota: A imagem `screenshot.png` precisa ser criada/adicionada ao diretório `public/` para ser exibida.)*

Uma ferramenta interativa projetada para ajudar freelancers a calcular seu preço mínimo viável por hora, garantindo sustentabilidade financeira. A calculadora considera suas metas financeiras, custos operacionais e capacidade de trabalho para fornecer uma análise detalhada e um valor de tarifa recomendado.

## 🚀 Funcionalidades

*   **Cálculo de Tarifa Horária e Diária:** Determine seu preço ideal por hora e por dia para atingir suas metas financeiras e cobrir seus custos.
*   **Análise de Break-Even:** Entenda qual é o valor mínimo por hora para cobrir apenas seus custos e metas líquidas.
*   **Visão Geral Anual:** Um resumo dos dias trabalháveis, dias de descanso e horas faturáveis máximas no ano.
*   **Gráfico de Distribuição do Faturamento:** Visualize para onde vai cada parte do seu faturamento bruto (renda líquida, custos operacionais, impostos e lucro do negócio).
*   **Exportação em PDF:** Gere um relatório em PDF com todos os seus resultados para referência ou para compartilhar.
*   **Navegação por Passos:** Uma interface guiada e intuitiva para inserir suas informações em 4 etapas claras.

## 💡 Como Usar

A calculadora o guiará por 4 passos:

1.  **Suas Metas Financeiras:** Insira a renda líquida anual que você deseja levar para casa.
2.  **Seus Custos Operacionais:** Detalhe suas despesas mensais para manter seu negócio (custos fixos, SaaS, depreciação de equipamentos, etc.).
3.  **Sua Capacidade Real:** Configure sua capacidade de trabalho, incluindo dias de férias/folga, feriados, porcentagem de tempo faturável e margem de impostos.
4.  **Seu Preço Mínimo Viável:** Visualize os resultados, incluindo sua tarifa horária ideal, diária e a distribuição do seu faturamento.

## 🛠️ Tecnologias Utilizadas

*   **HTML5:** Estrutura da aplicação.
*   **CSS3:** Estilização (com variáveis CSS e um design responsivo).
*   **JavaScript (ESM):** Lógica interativa da calculadora.
*   **Vite:** Ferramenta de build e servidor de desenvolvimento rápido.
*   **Chart.js:** Para a criação do gráfico de distribuição do faturamento.
*   **html2pdf.js:** Para a funcionalidade de exportação dos resultados em PDF.
*   **Phosphor Icons:** Para os ícones da interface.

## ⚙️ Como Executar o Projeto Localmente

Para rodar este projeto em sua máquina local, siga os passos abaixo:

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/seu-usuario/projeto-calculadora-freelancer.git
    cd projeto-calculadora-freelancer
    ```
    *(Nota: Altere `https://github.com/seu-usuario/projeto-calculadora-freelancer.git` para o URL real do seu repositório.)*

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Inicie o servidor de desenvolvimento:**
    ```bash
    npm run dev
    ```
    Isso iniciará um servidor de desenvolvimento local, geralmente em `http://localhost:5173`.

4.  **Construa para produção:**
    ```bash
    npm run build
    ```
    Isso gerará os arquivos otimizados na pasta `dist/` para deployment.

5.  **Pré-visualize a build de produção (opcional):**
    ```bash
    npm run preview
    ```
    Isso iniciará um servidor para servir os arquivos da build de produção.

