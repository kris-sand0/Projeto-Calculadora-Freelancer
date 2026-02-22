// Let's import Chart.js and HTML2PDF at the top of main.js implicitly if we use Vite modules, 
// wait, we can just replace the whole file to make imports clean.
import './style.css';
import Chart from 'chart.js/auto';
import html2pdf from 'html2pdf.js';

let costChart = null;

document.querySelector('#app').innerHTML = `
  <div class="container">
    <header class="text-center mb-8">
      <h1 class="text-gradient">Pare de adivinhar. Comece a lucrar.</h1>
      <p class="text-lg" style="color: var(--color-text-secondary);">O cálculo é honesto. Se o número parece alto, é porque você estava pagando para trabalhar.</p>
    </header>

    <div class="card" id="pdf-content">
      <div class="stepper" id="stepper">
        <div class="step active" data-step="1">1</div>
        <div class="step" data-step="2">2</div>
        <div class="step" data-step="3">3</div>
        <div class="step" data-step="4">4</div>
      </div>

      <div id="steps-container">
        <!-- Passo 1: Metas -->
        <div class="step-content active" id="step-1">
          <h2>1. Suas Metas Financeiras</h2>
          <p class="text-sm mb-4" style="color: var(--color-text-muted);">Qual a renda líquida anual que você deseja levar para casa?</p>
          
          <div class="form-group">
            <label class="form-label" for="renda-desejada">Renda Líquida Anual (R$)</label>
            <input type="number" id="renda-desejada" class="form-input" placeholder="Ex: 120000" value="120000">
          </div>
          
          <div class="form-group">
            <label class="form-label">Ajuste Rápido (+ Relação Anual)</label>
            <input type="range" id="renda-slider" min="30000" max="500000" step="5000" value="120000">
            <div class="flex justify-between text-sm mt-2" style="color: var(--color-text-muted);">
              <span>R$ 30k</span>
              <span id="renda-slider-val" class="font-bold text-gradient">R$ 120.000,00</span>
              <span>R$ 500k</span>
            </div>
          </div>
          
          <div class="flex justify-between mt-8">
            <div></div> <!-- Spacer -->
            <button class="btn btn-primary next-step" data-target="2">Avançar para Custos <i class="ph ph-arrow-right"></i></button>
          </div>
        </div>

        <!-- Passo 2: Custos -->
        <div class="step-content" id="step-2">
          <h2>2. Seus Custos Operacionais</h2>
          <p class="text-sm mb-4" style="color: var(--color-text-muted);">Despesas para manter seu negócio rodando (Valores Mensais)</p>
          
          <div class="grid-2">
            <div class="form-group">
              <label class="form-label" for="custos-fixos">Custos Fixos (Internet, Luz, Contador)</label>
              <input type="number" id="custos-fixos" class="form-input" value="800">
            </div>
            <div class="form-group">
              <label class="form-label" for="custos-saas">Assinaturas SaaS (Adobe, Figma, ChatGPT)</label>
              <input type="number" id="custos-saas" class="form-input" value="300">
            </div>
            <div class="form-group">
              <label class="form-label" for="depreciacao">Reserva P/ Equipamento (Notebook, Celular)</label>
              <input type="number" id="depreciacao" class="form-input" value="400">
            </div>
            <div class="form-group">
              <label class="form-label" for="custos-outros">Outros / Imprevistos</label>
              <input type="number" id="custos-outros" class="form-input" value="200">
            </div>
          </div>
          
          <div class="info-box">
            <strong>Dica:</strong> Pequenos custos de software SaaS corroem sua margem rapidamente. Anotamos tudo!
          </div>

          <div class="flex justify-between mt-8">
            <button class="btn btn-secondary prev-step" data-target="1"><i class="ph ph-arrow-left"></i> Voltar</button>
            <button class="btn btn-primary next-step" data-target="3">Avançar para Capacidade <i class="ph ph-arrow-right"></i></button>
          </div>
        </div>

        <!-- Passo 3: Capacidade -->
        <div class="step-content" id="step-3">
          <h2>3. Sua Capacidade Real</h2>
          <p class="text-sm mb-4" style="color: var(--color-text-muted);">Ninguém trabalha 100% faturável. Administrar custa tempo.</p>
          
          <div class="grid-2">
            <div class="form-group">
              <label class="form-label" for="dias-ferias">Dias de Férias/Folga por Ano</label>
              <input type="number" id="dias-ferias" class="form-input" value="30">
            </div>
            <div class="form-group">
              <label class="form-label" for="feriados">Feriados Regionais/Nacionais</label>
              <input type="number" id="feriados" class="form-input" value="12">
            </div>
            <div class="form-group">
              <label class="form-label" for="eficiencia">Tempo Faturável (%)</label>
              <input type="number" id="eficiencia" class="form-input" value="65" max="100">
              <p class="text-sm mt-1" style="color: var(--color-danger)">Realista: 60-70%. O restante é prospecção/admin.</p>
            </div>
            <div class="form-group">
              <label class="form-label" for="impostos">Margem de Impostos (%)</label>
              <input type="number" id="impostos" class="form-input" value="20" max="50">
            </div>
          </div>
          
          <div class="flex justify-between mt-8">
            <button class="btn btn-secondary prev-step" data-target="2"><i class="ph ph-arrow-left"></i> Voltar</button>
            <button class="btn btn-primary next-step" id="btn-calcular" data-target="4">Calcular Tarifa <i class="ph ph-calculator"></i></button>
          </div>
        </div>

        <!-- Passo 4: Resultados -->
        <div class="step-content" id="step-4">
          <div id="resultado-dashboard">
            <h2>4. Seu Preço Mínimo Viável</h2>
            <div class="grid-2 mt-4">
              
              <div class="result-highlight">
                <p class="form-label" style="margin-bottom:0">Tarifa Horária Ideal (+20% Lucro de Negócio)</p>
                <div class="result-value" id="tarifa-hora">R$ 0</div>
                <p class="text-sm" style="color: var(--color-text-secondary);">Seu Break-Even: <span id="tarifa-breakeven">R$ 0</span></p>
                <div class="mt-4 text-left">
                   <p class="text-sm" style="color: var(--color-text-primary);">Tarifa Diária: <strong id="tarifa-diaria" class="text-gradient">R$ 0</strong></p>
                </div>
              </div>
              
              <div class="card" style="padding: 1.5rem;">
                <h3>Resumo Anual <i class="ph ph-calendar-blank"></i></h3>
                <ul style="list-style: none; color: var(--color-text-secondary);" class="mt-4 gap-2 flex flex-col">
                  <li class="flex justify-between"><span>Dias Totais:</span> <span>365</span></li>
                  <li class="flex justify-between"><span>Descanso/Inativo:</span> <span id="res-descanso">0</span></li>
                  <li class="flex justify-between" style="border-top:1px solid var(--color-border); padding-top: 0.5rem"><span>Dias Úteis Reais:</span> <span class="font-bold text-gradient" id="res-uteis">0</span></li>
                  <li class="flex justify-between mt-2"><span>Horas MÁX Faturáveis:</span> <span id="res-horas-faturaveis" class="font-bold">0h</span></li>
                </ul>
              </div>

            </div>
            
            <div class="mt-8">
              <h3>Para onde vai o seu faturamento bruto?</h3>
              <div class="chart-container mt-4" style="height: 350px; display: flex; justify-content: center;">
                 <canvas id="costChart"></canvas>
              </div>
            </div>

            <div class="grid-2 mt-8 pdf-ignore">
              <div class="info-box" style="margin:0; border-left-color: var(--color-emerald-500); background-color: var(--color-emerald-glow);">
                <strong style="color: var(--color-emerald-500)">Script Anti-Choro 🛡️</strong><br/>
                <em style="color: var(--color-text-primary)">"Entendo que possa parecer alto. Este valor reflete uma fundação sustentável e legal para que eu possa entregar o melhor para o seu projeto com 100% de foco. Podemos diminuir o escopo para caber no budget?"</em>
              </div>
              
              <div class="flex justify-between items-center gap-4">
                <button class="btn btn-secondary" style="flex:1" onclick="alert('Compartilhado!')"><i class="ph ph-linkedin-logo"></i> Compartilhar</button>
                <button id="export-pdf" class="btn btn-primary" style="flex:1"><i class="ph ph-file-pdf"></i> Salvar PDF</button>
              </div>
            </div>
            
            <div class="text-center mt-8 text-sm" style="color: var(--color-text-muted);">
              <p>Disclaimer: Os cálculos são estimativas matemáticas elaboradas para educação financeira. Consulte um contabilista certificado ou tributarista local para decisões fiscais finais.</p>
            </div>

            <div class="flex justify-between mt-4 pdf-ignore">
              <button class="btn btn-secondary prev-step" data-target="3"><i class="ph ph-arrow-left"></i> Recalcular Cenários</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
`;

// Logic for Navigation
const steps = document.querySelectorAll('.step');
const contents = document.querySelectorAll('.step-content');

function goToStep(stepNum) {
  contents.forEach(el => el.classList.remove('active'));
  document.getElementById(`step-${stepNum}`).classList.add('active');
  
  steps.forEach(el => {
    const s = parseInt(el.getAttribute('data-step'));
    el.classList.remove('active');
    if (s < stepNum) el.classList.add('completed');
    else el.classList.remove('completed');
    
    if (s === stepNum) el.classList.add('active');
  });
  
  if (stepNum === 4) {
    calculateResults();
  }
}

document.querySelectorAll('.next-step, .prev-step').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const target = parseInt(e.currentTarget.getAttribute('data-target'));
    goToStep(target);
  });
});

// Logic for Sliders and Sync
const rendaDesejada = document.getElementById('renda-desejada');
const rendaSlider = document.getElementById('renda-slider');
const rendaSliderVal = document.getElementById('renda-slider-val');

function formatBRL(val) {
  return Number(val).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

rendaSlider.addEventListener('input', (e) => {
  rendaDesejada.value = e.target.value;
  rendaSliderVal.textContent = formatBRL(e.target.value);
});

rendaDesejada.addEventListener('input', (e) => {
  rendaSlider.value = e.target.value;
  rendaSliderVal.textContent = formatBRL(e.target.value);
  // Auto calculate if in step 4
  if (document.getElementById('step-4').classList.contains('active')) calculateResults();
});

// Add auto calculate for all inputs in step 1-3 if we revisit
const allInputs = document.querySelectorAll('.form-input');
allInputs.forEach(input => {
    input.addEventListener('input', () => {
        if (document.getElementById('step-4').classList.contains('active')) calculateResults();
    });
});


// Calculate Method
function calculateResults() {
  const renda = parseFloat(document.getElementById('renda-desejada').value) || 0;
  
  const cFixos = parseFloat(document.getElementById('custos-fixos').value) || 0;
  const cSaas = parseFloat(document.getElementById('custos-saas').value) || 0;
  const cDeprec = parseFloat(document.getElementById('depreciacao').value) || 0;
  const cOutros = parseFloat(document.getElementById('custos-outros').value) || 0;
  const custosAnuais = (cFixos + cSaas + cDeprec + cOutros) * 12;
  
  const diasFerias = parseFloat(document.getElementById('dias-ferias').value) || 0;
  const feriados = parseFloat(document.getElementById('feriados').value) || 0;
  const eficiencia = parseFloat(document.getElementById('eficiencia').value) || 60;
  const impostos = parseFloat(document.getElementById('impostos').value) || 0;
  
  const finaisDeSemana = 104; // 52 semanas * 2
  const diasInativos = finaisDeSemana + diasFerias + feriados;
  const diasUteisAnuais = 365 - diasInativos;
  
  // Assumindo 8h dedicação total por dia
  const horasTotais = diasUteisAnuais * 8;
  const horasFaturaveis = horasTotais * (eficiencia / 100);
  
  // TotalBruto necessário
  const markupLucro = 1.2; // 20%
  const sobraNecessariaBreakEven = renda + custosAnuais; // Break Even Pessoal + Custos Empresa
  const faturamentoBreakEven = sobraNecessariaBreakEven / (1 - (impostos / 100)); // Repassando impostos pro cliente
  
  const sobraNecessariaLucro = (renda * markupLucro) + custosAnuais; // Lucramos apenas em cima do risco da hora pessoal
  // (Ou você poderia botar markupEmCimaDeTudo)
  
  const faturamentoLucro = sobraNecessariaLucro / (1 - (impostos / 100));
  
  const tarifaBreakEven = faturamentoBreakEven / horasFaturaveis;
  const tarifaLucro = faturamentoLucro / horasFaturaveis;
  
  document.getElementById('tarifa-hora').textContent = formatBRL(tarifaLucro);
  document.getElementById('tarifa-breakeven').textContent = formatBRL(tarifaBreakEven) + '/h';
  document.getElementById('tarifa-diaria').textContent = formatBRL(tarifaLucro * 8 * (eficiencia/100)); // Valor para vender 1 dia (8h com % de eficiencia)
  
  document.getElementById('res-descanso').textContent = `${diasInativos} dias`;
  document.getElementById('res-uteis').textContent = `${diasUteisAnuais} dias`;
  document.getElementById('res-horas-faturaveis').textContent = `${Math.round(horasFaturaveis)}h`;
  
  // Render Chart
  const ctx = document.getElementById('costChart').getContext('2d');
  
  // Val para o grafico
  // Faturamento = Impostos + Custos + Renda + Lucro(20% da renda)
  const impostoAnual = faturamentoLucro * (impostos / 100);
  const lucroAnual = (renda * markupLucro) - renda;
  
  if (costChart) {
      costChart.destroy();
  }
  
  Chart.defaults.color = '#94a3b8';
  Chart.defaults.font.family = "'Inter', sans-serif";
  
  costChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
          labels: ['Sua Renda Líquida', 'Custos Operacionais', 'Impostos', 'Lucro do Negócio (Retenção)'],
          datasets: [{
              data: [renda, custosAnuais, impostoAnual, lucroAnual],
              backgroundColor: [
                  '#10b981', // Verde Esmeralda (Renda)
                  '#3b82f6', // Azul Real (Custos)
                  '#ef4444', // Vermelho (Impostos)
                  '#059669', // Verde Escuro (Lucro Empresa)
              ],
              borderColor: '#121212',
              borderWidth: 2,
              hoverOffset: 4
          }]
      },
      options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
              legend: {
                  position: 'bottom',
                  labels: {
                      padding: 20
                  }
              },
              tooltip: {
                  callbacks: {
                      label: function(context) {
                          let label = context.label || '';
                          if (label) {
                              label += ': ';
                          }
                          if (context.parsed !== null) {
                              label += new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(context.parsed);
                          }
                          return label;
                      }
                  }
              }
          }
      }
  });
}

// PDF Export Functionality
document.getElementById('export-pdf').addEventListener('click', () => {
    const element = document.getElementById('pdf-content');
    
    // Oculta coisas visuais não pertinentes ao PDF temporariamente
    const ignores = document.querySelectorAll('.pdf-ignore');
    ignores.forEach(el => el.style.display = 'none');
    
    const opt = {
      margin:       10,
      filename:     'Diagnostico_Tarifa_Freelancer.pdf',
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, backgroundColor: '#121212' },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    
    html2pdf().from(element).set(opt).save().then(() => {
        // Restaura
        ignores.forEach(el => el.style.display = '');
    });
});

