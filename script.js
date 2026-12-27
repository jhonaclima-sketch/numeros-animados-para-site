  // Tema inicial segue o sistema; o botão alterna manualmente.
  document.documentElement.setAttribute("data-theme",
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
;
"use strict";
var REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

var CATEGORIAS = [
  { id:"contadores", nome:"Contadores", cor:"#4f46e5" },
  { id:"rolantes",   nome:"Dígitos rolantes", cor:"#db2777" },
  { id:"moeda",      nome:"Moeda e porcentagem", cor:"#0e9f6e" },
  { id:"painel",     nome:"Painel e estatísticas", cor:"#0891b2" },
  { id:"efeitos",    nome:"Efeitos", cor:"#d97706" }
];
function corCat(id){ for (var i=0;i<CATEGORIAS.length;i++) if (CATEGORIAS[i].id===id) return CATEGORIAS[i].cor; return "#888"; }
function nomeCat(id){ for (var i=0;i<CATEGORIAS.length;i++) if (CATEGORIAS[i].id===id) return CATEGORIAS[i].nome; return id; }

/* tipo: count | countdown | bounce | steps | timer | odo | slot | flip | slide |
         cascade | type | bar | ring | pricedrop | goal | chart | stat | stars |
         live | likes | pulse | neon | gradient | confetti | extrude          */
var MODELOS = [
  { id:"classico", nome:"Contador clássico", cat:"contadores", tipo:"count", valor:1250, rotulo:"clientes atendidos",
    desc:"Sobe de zero até o valor final com desaceleração suave. O clássico das páginas de venda e da seção “números da empresa”." },
  { id:"suave", nome:"Contador super suave", cat:"contadores", tipo:"count", valor:480, rotulo:"projetos entregues", easing:"expo",
    desc:"Arranca rápido e pousa bem devagar no final, com easing exponencial. Sensação premium em painéis e portfólios." },
  { id:"sufixo", nome:"Contador com sufixo +", cat:"contadores", tipo:"count", valor:5000, sufixo:"+", rotulo:"alunos formados",
    desc:"Conta até o valor e mostra o sinal de “mais” no fim, formatando os milhares com ponto no padrão brasileiro." },
  { id:"decimal", nome:"Contador decimal", cat:"contadores", tipo:"count", valor:4.9, formato:"dec1", rotulo:"nota média dos clientes",
    desc:"Anima casas decimais com vírgula, perfeito para notas, médias e índices que não são números inteiros." },
  { id:"regressiva", nome:"Contagem regressiva", cat:"contadores", tipo:"countdown", valor:10, rotulo:"o lançamento começa em…",
    desc:"Desce de 10 até zero, um número por vez, com um pulinho a cada troca. Ideal para lançamentos e ofertas relâmpago." },
  { id:"elastico", nome:"Contador elástico", cat:"contadores", tipo:"bounce", valor:750, rotulo:"vagas preenchidas",
    desc:"Passa um pouquinho do valor final e volta, como uma mola. Chama atenção sem precisar de mais nada na tela." },
  { id:"passos", nome:"Contador em passos", cat:"contadores", tipo:"steps", valor:2500, passo:250, rotulo:"produtos cadastrados",
    desc:"Sobe em saltos iguais — de 250 em 250 — igual contador de estoque ou de pontos de fidelidade." },
  { id:"ano", nome:"Ano que conta", cat:"contadores", tipo:"count", valor:2027, formato:"ano", rotulo:"o ano da virada",
    desc:"Conta até o ano sem ponto de milhar. Ótimo para páginas de Ano Novo, aniversário da empresa e retrospectivas." },
  { id:"cronometro", nome:"Cronômetro", cat:"contadores", tipo:"timer", valor:90, rotulo:"tempo de leitura",
    desc:"Conta o tempo em minutos e segundos (00:00 até 01:30), no formato de relógio digital." },

  { id:"odometro", nome:"Odômetro", cat:"rolantes", tipo:"odo", valor:1250, rotulo:"pedidos realizados",
    desc:"Cada dígito rola na sua própria coluninha, igual ao hodômetro do carro. Um dos efeitos mais elegantes para estatísticas." },
  { id:"caca-niquel", nome:"Caça-níquel", cat:"rolantes", tipo:"slot", valor:777, rotulo:"número da sorte",
    desc:"Os dígitos giram várias voltas com borrão de movimento e param um a um, da esquerda para a direita." },
  { id:"flip", nome:"Dígitos virando (flip)", cat:"rolantes", tipo:"flip", valor:365, rotulo:"dias de garantia",
    desc:"Cada dígito vira em 3D ao aparecer, em sequência, como as plaquinhas dos relógios antigos de aeroporto." },
  { id:"desliza", nome:"Dígitos deslizando", cat:"rolantes", tipo:"slide", valor:8540, rotulo:"visitas neste mês",
    desc:"Os números sobem de baixo para cima em cascata suave, um atrás do outro, até formar o valor final." },
  { id:"cascata", nome:"Cascata com desfoque", cat:"rolantes", tipo:"cascade", valor:1250000, rotulo:"visualizações",
    desc:"Dígitos grandes surgem desfocados e vão focando em onda. Perfeito para números de impacto em tela cheia." },
  { id:"maquina", nome:"Máquina de escrever", cat:"rolantes", tipo:"type", texto:"R$ 2.499,90", rotulo:"preço final",
    desc:"O valor é digitado caractere por caractere com o cursor piscando, como se alguém estivesse escrevendo na tela." },

  { id:"reais", nome:"Valor em reais", cat:"moeda", tipo:"count", valor:1250, formato:"money", rotulo:"receita do mês",
    desc:"Conta já formatando em reais, com ponto nos milhares, vírgula e os centavos — do jeitinho brasileiro." },
  { id:"barra", nome:"Porcentagem com barra", cat:"moeda", tipo:"bar", valor:87, rotulo:"da meta de vendas",
    desc:"A porcentagem conta enquanto a barra de progresso enche junto. Clássico de metas, cursos e vaquinhas." },
  { id:"anel", nome:"Porcentagem em anel", cat:"moeda", tipo:"ring", valor:92, rotulo:"de satisfação",
    desc:"Um anel circular se fecha ao redor da porcentagem. Muito usado em painéis, relatórios e páginas de resultados." },
  { id:"preco", nome:"Preço caindo", cat:"moeda", tipo:"pricedrop", de:199.90, valor:119.90, rotulo:"só esta semana",
    desc:"O preço antigo fica riscado e o novo desce contando até o valor promocional, com selo de desconto." },
  { id:"meta", nome:"Meta de arrecadação", cat:"moeda", tipo:"goal", valor:7800, meta:10000, rotulo:"arrecadados até agora",
    desc:"Mostra quanto já foi arrecadado, a barra de progresso e a porcentagem da meta — pronto para campanhas e rifas." },
  { id:"grafico", nome:"Gráfico de vendas", cat:"moeda", tipo:"chart", valor:48750, formato:"money0", rotulo:"vendidos no semestre",
    desc:"O total conta enquanto as barrinhas dos meses crescem. Um mini gráfico de painel sem nenhuma biblioteca." },

  { id:"stat-clientes", nome:"Cartão de clientes", cat:"painel", tipo:"stat", valor:12480, icone:"users", rotulo:"Clientes ativos", delta:"+12,5% este mês",
    desc:"Cartão de painel administrativo com ícone, total contando e a variação do mês em verde." },
  { id:"stat-vendas", nome:"Cartão de vendas", cat:"painel", tipo:"stat", valor:3842.50, formato:"money", icone:"cart", rotulo:"Vendas de hoje", delta:"+8,2% vs. ontem",
    desc:"O mesmo cartão de painel, mas contando em reais — para faturamento, ticket médio e caixa do dia." },
  { id:"avaliacao", nome:"Avaliação com estrelas", cat:"painel", tipo:"stars", valor:4.9, rotulo:"1.284 avaliações",
    desc:"A nota conta até 4,9 enquanto as estrelas acendem uma a uma. Ideal para depoimentos e páginas de produto." },
  { id:"seguidores", nome:"Seguidores abreviado", cat:"painel", tipo:"count", valor:128000, formato:"compact", rotulo:"seguidores",
    desc:"Conta e abrevia no estilo das redes sociais: 128 mil, em vez de 128.000. Serve para curtidas e inscritos também." },
  { id:"ao-vivo", nome:"Visitantes ao vivo", cat:"painel", tipo:"live", valor:342, rotulo:"visitantes no site agora",
    desc:"O número oscila sozinho, subindo e descendo de pouquinho, com a bolinha verde pulsando de “ao vivo”." },
  { id:"curtidas", nome:"Curtidas clicáveis", cat:"painel", tipo:"likes", valor:1284, rotulo:"toque no coração",
    desc:"Toque no coração: ele enche de cor, dá um pulinho e o contador de curtidas sobe na hora." },

  { id:"pulso", nome:"Número pulsante", cat:"efeitos", tipo:"pulse", valor:250, sufixo:"%", rotulo:"de crescimento",
    desc:"Depois de contar, o número continua batendo como um coração, puxando o olho para o dado mais importante." },
  { id:"neon", nome:"Número neon", cat:"efeitos", tipo:"neon", valor:2027, formato:"ano", rotulo:"ano novo, vida nova",
    desc:"Letreiro de neon sobre fundo escuro, com brilho e uma piscadinha ocasional, igual placa de bar à noite." },
  { id:"gradiente", nome:"Número em degradê", cat:"efeitos", tipo:"gradient", valor:99.9, formato:"dec1", sufixo:"%", rotulo:"de disponibilidade",
    desc:"O degradê colorido corre por dentro dos dígitos enquanto eles contam. Visual moderno para páginas de produto." },
  { id:"confete", nome:"Meta com confete", cat:"efeitos", tipo:"confetti", valor:1000, rotulo:"vendas alcançadas!",
    desc:"Quando a contagem bate a meta, estoura uma chuvinha de confetes coloridos para comemorar." },
  { id:"sombra3d", nome:"Número 3D", cat:"efeitos", tipo:"extrude", valor:50, sufixo:"%", rotulo:"OFF em toda a loja",
    desc:"Sombra em camadas que dá profundidade de cartaz impresso. Forte para promoções e chamadas grandes." }
];

/* ================= formatação e animação ================= */
function fmt(v, formato){
  if (formato === "dec1") return v.toFixed(1).replace(".", ",");
  if (formato === "money") return "R$ " + v.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2});
  if (formato === "money0") return "R$ " + Math.round(v).toLocaleString("pt-BR");
  if (formato === "compact"){
    if (v >= 1000000) return (v/1000000).toFixed(1).replace(".",",") + " mi";
    if (v >= 1000) return Math.round(v/1000) + " mil";
    return String(Math.round(v));
  }
  if (formato === "ano") return String(Math.round(v));
  if (formato === "tempo"){
    var s = Math.round(v), mm = Math.floor(s/60), ss = s % 60;
    return (mm<10?"0":"") + mm + ":" + (ss<10?"0":"") + ss;
  }
  return Math.round(v).toLocaleString("pt-BR");
}
var EASINGS = {
  cubic: function(t){ return 1 - Math.pow(1-t,3); },
  expo:  function(t){ return t >= 1 ? 1 : 1 - Math.pow(2,-10*t); },
  back:  function(t){ var c = 1.70158, u = t - 1; return 1 + (c+1)*u*u*u + c*u*u; },
  linear:function(t){ return t; }
};
function cancelar(st){
  if (st.raf) cancelAnimationFrame(st.raf);
  st.raf = 0;
  st.timers.forEach(clearTimeout); st.timers = [];
  if (st.intervalo){ clearInterval(st.intervalo); st.intervalo = 0; }
}
function depois(st, fn, ms){ st.timers.push(setTimeout(fn, REDUCED ? 0 : ms)); }
function animarValor(st, de, ate, dur, easing, aoAtualizar, aoTerminar){
  if (REDUCED || dur <= 0){ aoAtualizar(ate); if (aoTerminar) aoTerminar(); return; }
  var inicio = null, fn = EASINGS[easing] || EASINGS.cubic;
  function passo(ts){
    if (!inicio) inicio = ts;
    var t = Math.min((ts - inicio) / dur, 1);
    aoAtualizar(de + (ate - de) * fn(t));
    if (t < 1){ st.raf = requestAnimationFrame(passo); }
    else { st.raf = 0; if (aoTerminar) aoTerminar(); }
  }
  st.raf = requestAnimationFrame(passo);
}
function el(tag, cls, texto){
  var e = document.createElement(tag);
  if (cls) e.className = cls;
  if (texto != null) e.textContent = texto;
  return e;
}
function rotulo(m){ return el("div","num-label", m.rotulo || ""); }
function contarNo(st, alvo, m, opcoes){
  opcoes = opcoes || {};
  var de = opcoes.de != null ? opcoes.de : 0;
  var ate = opcoes.ate != null ? opcoes.ate : m.valor;
  animarValor(st, de, ate, opcoes.dur || m.dur || 1800, opcoes.easing || m.easing || "cubic",
    function(v){
      alvo.textContent = (m.prefixo || "") + fmt(v, m.formato) + (m.sufixo || "");
      if (opcoes.aoAtualizar) opcoes.aoAtualizar(v);
    }, opcoes.aoTerminar);
}
var ICONES = {
  users:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5"/><path d="M16 5.2a3.5 3.5 0 0 1 0 5.9M18.5 15.4c1.6.7 2.7 2.2 3.1 4.6"/></svg>',
  cart:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><path d="M2.5 3h2l2.6 12.5a1.5 1.5 0 0 0 1.5 1.2h8.9a1.5 1.5 0 0 0 1.5-1.2L21 7H6"/></svg>'
};

/* ================= construtores das demos =================
   Cada um monta o palco e devolve a função "tocar" (repetir). */
function montarDemo(st){
  var m = st.m, palco = st.palco;
  palco.innerHTML = "";
  palco.classList.remove("neon");

  if (m.tipo === "count" || m.tipo === "pulse" || m.tipo === "neon" || m.tipo === "gradient" || m.tipo === "extrude"){
    var cls = "big-num";
    if (m.tipo === "pulse") cls += " pulse-num";
    if (m.tipo === "neon"){ cls += " neon-num"; palco.classList.add("neon"); }
    if (m.tipo === "gradient") cls += " grad-num";
    if (m.tipo === "extrude") cls += " extrude-num";
    var num = el("div", cls, fmt(0, m.formato));
    palco.appendChild(num); palco.appendChild(rotulo(m));
    return function(){ contarNo(st, num, m); };
  }

  if (m.tipo === "bounce"){
    var numB = el("div","big-num","0");
    palco.appendChild(numB); palco.appendChild(rotulo(m));
    return function(){ contarNo(st, numB, m, { easing:"back", dur:1500 }); };
  }

  if (m.tipo === "steps"){
    var numS = el("div","big-num","0");
    palco.appendChild(numS); palco.appendChild(rotulo(m));
    return function(){
      animarValor(st, 0, m.valor, 1600, "linear", function(v){
        numS.textContent = fmt(Math.min(Math.floor(v / m.passo) * m.passo, m.valor));
      }, function(){ numS.textContent = fmt(m.valor); });
    };
  }

  if (m.tipo === "countdown"){
    var numC = el("div","big-num", String(m.valor));
    var labC = rotulo(m);
    palco.appendChild(numC); palco.appendChild(labC);
    return function(){
      labC.textContent = m.rotulo;
      var atual = m.valor;
      function mostra(){
        numC.textContent = String(atual);
        if (!REDUCED) numC.animate(
          [{transform:"scale(1.35)",opacity:.4},{transform:"scale(1)",opacity:1}],
          {duration:380, easing:"cubic-bezier(.22,1,.36,1)"});
        if (atual > 0){ atual--; depois(st, mostra, 520); }
        else labC.textContent = "Começou!";
      }
      mostra();
    };
  }

  if (m.tipo === "timer"){
    var numT = el("div","big-num","00:00");
    palco.appendChild(numT); palco.appendChild(rotulo(m));
    return function(){
      animarValor(st, 0, m.valor, 2800, "linear", function(v){ numT.textContent = fmt(v,"tempo"); });
    };
  }

  if (m.tipo === "odo" || m.tipo === "slot"){
    var textoFinal = fmt(m.valor);
    var odo = el("div","odo");
    odo.setAttribute("aria-label", textoFinal);
    var colunas = [];
    textoFinal.split("").forEach(function(ch){
      if (/\d/.test(ch)){
        var col = el("div","odo-col"), strip = el("div","odo-strip");
        var digitos = [];
        if (m.tipo === "slot"){
          for (var r = 0; r < 2; r++) for (var d = 0; d <= 9; d++) digitos.push(d);
          for (var d2 = 0; d2 <= Number(ch); d2++) digitos.push(d2);
        } else {
          for (var d3 = 0; d3 <= 9; d3++) digitos.push(d3);
        }
        digitos.forEach(function(d){ strip.appendChild(el("span", null, String(d))); });
        col.appendChild(strip); odo.appendChild(col);
        colunas.push({ strip:strip, indice:digitos.length - 1 });
      } else {
        odo.appendChild(el("span","odo-sep", ch));
      }
    });
    palco.appendChild(odo); palco.appendChild(rotulo(m));
    return function(){
      colunas.forEach(function(c){ c.strip.style.transition = "none"; c.strip.style.transform = "translateY(0)"; });
      void odo.offsetWidth;
      if (m.tipo === "slot" && !REDUCED) odo.classList.add("slot-blur");
      var maior = 0;
      colunas.forEach(function(c, i){
        var dur = m.tipo === "slot" ? 1500 + i * 420 : 1300 + i * 140;
        maior = Math.max(maior, dur);
        c.strip.style.transition = REDUCED ? "none" :
          "transform " + dur + "ms cubic-bezier(.15,.85,.25,1) " + (m.tipo === "odo" ? i * 90 : 0) + "ms";
        c.strip.style.transform = "translateY(-" + c.indice + "em)";
      });
      depois(st, function(){ odo.classList.remove("slot-blur"); }, maior);
    };
  }

  if (m.tipo === "flip" || m.tipo === "slide" || m.tipo === "cascade"){
    var wrap = el("div","big-num");
    var pecas = [];
    fmt(m.valor).split("").forEach(function(ch){
      if (m.tipo === "slide" && /\d/.test(ch)){
        var mascara = el("span");
        mascara.style.cssText = "display:inline-block;overflow:hidden;vertical-align:top";
        var dentro = el("span","digit", ch);
        mascara.appendChild(dentro); wrap.appendChild(mascara); pecas.push(dentro);
      } else {
        var p = el("span","digit", ch);
        wrap.appendChild(p); pecas.push(p);
      }
    });
    palco.appendChild(wrap); palco.appendChild(rotulo(m));
    return function(){
      pecas.forEach(function(p, i){
        if (REDUCED){ p.style.opacity = 1; return; }
        var quadros;
        if (m.tipo === "flip") quadros = [
          {transform:"rotateX(92deg)",opacity:0},
          {transform:"rotateX(-14deg)",opacity:1,offset:.65},
          {transform:"rotateX(0deg)",opacity:1}];
        else if (m.tipo === "slide") quadros = [
          {transform:"translateY(115%)",opacity:0},
          {transform:"translateY(0)",opacity:1}];
        else quadros = [
          {transform:"translateY(20px) scale(.92)",opacity:0,filter:"blur(10px)"},
          {transform:"translateY(0) scale(1)",opacity:1,filter:"blur(0)"}];
        p.animate(quadros, {duration: m.tipo === "cascade" ? 750 : 620,
          delay: i * (m.tipo === "cascade" ? 95 : 150),
          easing:"cubic-bezier(.22,1,.36,1)", fill:"both"});
      });
    };
  }

  if (m.tipo === "type"){
    var numTy = el("div","big-num");
    var spanTxt = el("span"), caret = el("span","caret");
    numTy.appendChild(spanTxt); numTy.appendChild(caret);
    palco.appendChild(numTy); palco.appendChild(rotulo(m));
    return function(){
      spanTxt.textContent = "";
      if (REDUCED){ spanTxt.textContent = m.texto; return; }
      var i = 0;
      (function digita(){
        if (i <= m.texto.length){
          spanTxt.textContent = m.texto.slice(0, i); i++;
          depois(st, digita, 105);
        }
      })();
    };
  }

  if (m.tipo === "bar" || m.tipo === "goal"){
    var numBar = el("div","big-num","0%");
    var track = el("div","bar-track"), fill = el("div","bar-fill");
    track.appendChild(fill);
    palco.appendChild(numBar); palco.appendChild(track);
    var metaLinha = null;
    if (m.tipo === "goal"){
      metaLinha = el("div","goal-meta","");
      palco.appendChild(metaLinha);
    }
    palco.appendChild(rotulo(m));
    return function(){
      if (m.tipo === "bar"){
        animarValor(st, 0, m.valor, 1700, "cubic", function(v){
          numBar.textContent = Math.round(v) + "%";
          fill.style.width = v + "%";
        });
      } else {
        var pct = Math.round(m.valor / m.meta * 100);
        animarValor(st, 0, m.valor, 1800, "cubic", function(v){
          numBar.textContent = fmt(v,"money0");
          fill.style.width = (v / m.meta * 100) + "%";
          metaLinha.textContent = Math.round(v / m.meta * 100) + "% da meta de " + fmt(m.meta,"money0");
        });
        void pct;
      }
    };
  }

  if (m.tipo === "ring"){
    var C = 2 * Math.PI * 52;
    var ringWrap = el("div","ring-wrap");
    ringWrap.innerHTML =
      '<svg width="128" height="128" viewBox="0 0 128 128" aria-hidden="true">' +
      '<circle class="ring-bg" cx="64" cy="64" r="52"/>' +
      '<circle class="ring-fg" cx="64" cy="64" r="52" stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '"/></svg>';
    var ringNum = el("div","ring-num","0%");
    ringWrap.appendChild(ringNum);
    palco.appendChild(ringWrap); palco.appendChild(rotulo(m));
    var fg = ringWrap.querySelector(".ring-fg");
    return function(){
      animarValor(st, 0, m.valor, 1700, "cubic", function(v){
        ringNum.textContent = Math.round(v) + "%";
        fg.style.strokeDashoffset = C * (1 - v / 100);
      });
    };
  }

  if (m.tipo === "pricedrop"){
    var badge = el("div","badge-off","−40%");
    var antigo = el("div","price-old", fmt(m.de,"money"));
    var novo = el("div","big-num price-new", fmt(m.de,"money"));
    palco.appendChild(badge); palco.appendChild(antigo);
    palco.appendChild(novo); palco.appendChild(rotulo(m));
    return function(){
      animarValor(st, m.de, m.valor, 1600, "cubic", function(v){
        novo.textContent = fmt(v,"money");
      }, function(){
        if (!REDUCED) badge.animate(
          [{transform:"scale(1)"},{transform:"scale(1.25) rotate(-4deg)"},{transform:"scale(1)"}],
          {duration:450, easing:"ease-out"});
      });
    };
  }

  if (m.tipo === "chart"){
    var numCh = el("div","big-num", fmt(0,"money0"));
    var chart = el("div","chart");
    var alturas = [38,52,44,66,58,84], meses = ["jan","fev","mar","abr","mai","jun"], barras = [];
    alturas.forEach(function(h, i){
      var col = el("div","col"), barra = el("i");
      barra.style.transitionDelay = (i * 110) + "ms";
      col.appendChild(barra); col.appendChild(el("small", null, meses[i]));
      chart.appendChild(col); barras.push({ barra:barra, h:h });
    });
    palco.appendChild(numCh); palco.appendChild(chart); palco.appendChild(rotulo(m));
    return function(){
      barras.forEach(function(b){ b.barra.style.height = "0"; });
      void chart.offsetWidth;
      barras.forEach(function(b){ b.barra.style.height = b.h + "%"; });
      contarNo(st, numCh, m, { dur:1700 });
    };
  }

  if (m.tipo === "stat"){
    var inner = el("div","stat-inner");
    var ico = el("div","stat-ico"); ico.innerHTML = ICONES[m.icone] || ICONES.users;
    var textos = el("div");
    textos.appendChild(el("div","s-label", m.rotulo));
    var val = el("div","s-value", fmt(0, m.formato));
    textos.appendChild(val);
    textos.appendChild(el("div","delta", "▲ " + m.delta));
    inner.appendChild(ico); inner.appendChild(textos);
    palco.appendChild(inner);
    return function(){ contarNo(st, val, m, { dur:1700 }); };
  }

  if (m.tipo === "stars"){
    var numSt = el("div","big-num","0,0");
    var stars = el("div","stars");
    var estrelaSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.6l-5.8 3.1 1.1-6.5L2.6 9.6l6.5-.9Z"/></svg>';
    var listaEstrelas = [];
    for (var i = 0; i < 5; i++){
      var s = el("span"); s.innerHTML = estrelaSvg;
      s.firstChild.classList.add("dim");
      stars.appendChild(s); listaEstrelas.push(s.firstChild);
    }
    palco.appendChild(numSt); palco.appendChild(stars); palco.appendChild(rotulo(m));
    return function(){
      listaEstrelas.forEach(function(s){ s.classList.add("dim"); });
      contarNo(st, numSt, Object.assign({}, m, { formato:"dec1" }), { dur:1500 });
      listaEstrelas.forEach(function(s, i){
        depois(st, function(){
          s.classList.remove("dim");
          if (!REDUCED) s.animate(
            [{transform:"scale(.4) rotate(-30deg)"},{transform:"scale(1.25)"},{transform:"scale(1)"}],
            {duration:420, easing:"ease-out"});
        }, 250 + i * 260);
      });
    };
  }

  if (m.tipo === "live"){
    var linha = el("div","live-row");
    linha.appendChild(el("span","live-dot"));
    linha.appendChild(el("span", null, "AO VIVO"));
    var numLv = el("div","big-num", fmt(m.valor));
    var deltaLv = el("div","delta", "▲ 4 agora");
    palco.appendChild(linha); palco.appendChild(numLv);
    palco.appendChild(rotulo(m)); palco.appendChild(deltaLv);
    return function(){
      var atual = m.valor;
      animarValor(st, Math.max(0, m.valor - 60), m.valor, 900, "cubic", function(v){
        numLv.textContent = fmt(v);
      }, function(){
        if (REDUCED) return;
        st.intervalo = setInterval(function(){
          if (!document.body.contains(numLv) || !numLv.offsetParent) return;
          var mudanca = Math.floor(Math.random() * 16) - 6;
          if (mudanca === 0) mudanca = 3;
          atual = Math.max(120, atual + mudanca);
          numLv.textContent = fmt(atual);
          deltaLv.textContent = (mudanca > 0 ? "▲ " : "▼ ") + Math.abs(mudanca) + " agora";
          deltaLv.classList.toggle("down", mudanca < 0);
          numLv.animate([{transform:"scale(1.07)"},{transform:"scale(1)"}],{duration:320,easing:"ease-out"});
        }, 1700);
      });
    };
  }

  if (m.tipo === "likes"){
    var btn = el("button","heart-btn");
    btn.type = "button";
    btn.setAttribute("aria-label","Curtir");
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5S3.5 15.4 3.5 9.6A4.6 4.6 0 0 1 12 6.7a4.6 4.6 0 0 1 8.5 2.9c0 5.8-8.5 10.9-8.5 10.9Z"/></svg>';
    var numLk = el("div","big-num", fmt(m.valor));
    palco.appendChild(btn); palco.appendChild(numLk); palco.appendChild(rotulo(m));
    var curtido = false, total = m.valor;
    function alterna(){
      curtido = !curtido;
      total += curtido ? 1 : -1;
      btn.classList.toggle("liked", curtido);
      numLk.textContent = fmt(total);
      if (!REDUCED){
        btn.animate([{transform:"scale(1)"},{transform:"scale(1.35)"},{transform:"scale(1)"}],
          {duration:420, easing:"cubic-bezier(.22,1,.36,1)"});
        numLk.animate([{transform:"translateY(-4px)"},{transform:"translateY(0)"}],{duration:300});
      }
    }
    btn.addEventListener("click", alterna);
    return function(){
      curtido = false; total = m.valor;
      btn.classList.remove("liked");
      numLk.textContent = fmt(total);
      depois(st, function(){ if (!curtido) alterna(); }, 750);
    };
  }

  if (m.tipo === "confetti"){
    var numCf = el("div","big-num","0");
    palco.appendChild(numCf); palco.appendChild(rotulo(m));
    return function(){
      contarNo(st, numCf, m, { dur:1600, aoTerminar:function(){
        if (REDUCED) return;
        var cores = ["#4f46e5","#db2777","#f59e0b","#0e9f6e","#0891b2"];
        for (var i = 0; i < 28; i++){
          var p = el("span","particle");
          p.style.background = cores[i % cores.length];
          palco.appendChild(p);
          var ang = Math.random() * Math.PI * 2, dist = 70 + Math.random() * 110;
          var anim = p.animate([
            {transform:"translate(0,0) rotate(0deg)", opacity:1},
            {transform:"translate(" + Math.cos(ang)*dist + "px," + (Math.sin(ang)*dist + 60) + "px) rotate(" + (Math.random()*540-270) + "deg)", opacity:0}
          ], {duration:950 + Math.random()*450, easing:"cubic-bezier(.17,.84,.44,1)"});
          anim.onfinish = (function(peca){ return function(){ peca.remove(); }; })(p);
        }
        numCf.animate([{transform:"scale(1)"},{transform:"scale(1.14)"},{transform:"scale(1)"}],
          {duration:480, easing:"ease-out"});
      }});
    };
  }

  /* reserva: contador simples */
  var numR = el("div","big-num","0");
  palco.appendChild(numR); palco.appendChild(rotulo(m));
  return function(){ contarNo(st, numR, m); };
}

/* ================= código para copiar ================= */
function fmtJs(m){
  if (m.formato === "dec1") return "v.toFixed(1).replace('.', ',')";
  if (m.formato === "money") return "'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })";
  if (m.formato === "money0") return "'R$ ' + Math.round(v).toLocaleString('pt-BR')";
  if (m.formato === "compact") return "(v >= 1000 ? Math.round(v / 1000) + ' mil' : Math.round(v))";
  if (m.formato === "ano") return "Math.round(v)";
  return "Math.round(v).toLocaleString('pt-BR')";
}
var EASING_JS = {
  cubic: "1 - Math.pow(1 - t, 3)",
  expo: "1 - Math.pow(2, -10 * t)",
  back: "1 + 2.70158 * Math.pow(t - 1, 3) + 1.70158 * Math.pow(t - 1, 2)"
};
function snippetContador(m, cssExtra, easing, dur){
  var cls = "num-" + m.id;
  var prefixo = m.prefixo ? "'" + m.prefixo + "' + " : "";
  var sufixo = m.sufixo ? " + '" + m.sufixo + "'" : "";
  return "<!-- " + m.nome + " -->\n" +
'<div class="' + cls + '" data-valor="' + m.valor + '">0</div>\n' +
'<div class="' + cls + '-rotulo">' + m.rotulo + '</div>\n' +
"<style>\n" +
"  ." + cls + " { font: 800 48px Arial, sans-serif; font-variant-numeric: tabular-nums;" + (cssExtra ? " " + cssExtra : "") + " }\n" +
"  ." + cls + "-rotulo { font: 16px Arial, sans-serif; color: #666; }\n" +
"</style>\n" +
"<script>\n" +
"(function () {\n" +
"  var el = document.querySelector('." + cls + "');\n" +
"  var alvo = Number(el.dataset.valor); // troque o valor no data-valor\n" +
"  var inicio = null, duracao = " + (dur || 1800) + ";\n" +
"  function passo(ts) {\n" +
"    if (!inicio) inicio = ts;\n" +
"    var t = Math.min((ts - inicio) / duracao, 1);\n" +
"    var v = alvo * (" + (EASING_JS[easing || m.easing || "cubic"]) + ");\n" +
"    el.textContent = " + prefixo + "(" + fmtJs(m) + ")" + sufixo + ";\n" +
"    if (t < 1) requestAnimationFrame(passo);\n" +
"  }\n" +
"  requestAnimationFrame(passo);\n" +
"})();\n" +
"<\/script>";
}
function codigoDoModelo(m){
  var cls = "num-" + m.id;
  switch (m.tipo){
    case "count": return snippetContador(m);
    case "bounce": return snippetContador(m, "", "back", 1500);
    case "pulse": return snippetContador(m,
      "display: inline-block; animation: " + cls + "-pulso 1.15s ease-in-out infinite; }\n" +
      "  @keyframes " + cls + "-pulso { 0%,100% { transform: scale(1); } 18% { transform: scale(1.13); } 36% { transform: scale(1); } 54% { transform: scale(1.09); } 72% { transform: scale(1); } }\n" +
      "  ." + cls + " {");
    case "neon": return snippetContador(m,
      "display: inline-block; background: #070b1d; color: #7df9ff; padding: 18px 30px; border-radius: 16px; " +
      "text-shadow: 0 0 6px rgba(34,211,238,.95), 0 0 22px rgba(34,211,238,.75), 0 0 52px rgba(59,130,246,.8);");
    case "gradient": return snippetContador(m,
      "display: inline-block; background: linear-gradient(90deg,#4f46e5,#db2777,#f59e0b,#0891b2,#4f46e5); background-size: 300% 100%; " +
      "-webkit-background-clip: text; background-clip: text; color: transparent; animation: " + cls + "-deg 4s linear infinite; }\n" +
      "  @keyframes " + cls + "-deg { to { background-position: 300% 0; } }\n" +
      "  ." + cls + " {");
    case "extrude": return snippetContador(m,
      "color: #f59e0b; text-shadow: 1px 1px 0 #d97706, 2px 2px 0 #d97706, 3px 3px 0 #b45309, 4px 4px 0 #b45309, 5px 5px 0 #92400e, 7px 7px 14px rgba(0,0,0,.28);");

    case "steps": return "<!-- " + m.nome + " -->\n" +
'<div class="' + cls + '" data-valor="' + m.valor + '" data-passo="' + m.passo + '">0</div>\n' +
'<div class="' + cls + '-rotulo">' + m.rotulo + '</div>\n' +
"<style>\n  ." + cls + " { font: 800 48px Arial, sans-serif; font-variant-numeric: tabular-nums; }\n" +
"  ." + cls + "-rotulo { font: 16px Arial, sans-serif; color: #666; }\n</style>\n" +
"<script>\n(function () {\n" +
"  var el = document.querySelector('." + cls + "');\n" +
"  var alvo = Number(el.dataset.valor), passo = Number(el.dataset.passo);\n" +
"  var inicio = null;\n" +
"  function anima(ts) {\n" +
"    if (!inicio) inicio = ts;\n" +
"    var t = Math.min((ts - inicio) / 1600, 1);\n" +
"    var v = Math.min(Math.floor(alvo * t / passo) * passo, alvo);\n" +
"    el.textContent = v.toLocaleString('pt-BR');\n" +
"    if (t < 1) requestAnimationFrame(anima); else el.textContent = alvo.toLocaleString('pt-BR');\n" +
"  }\n  requestAnimationFrame(anima);\n})();\n<\/script>";

    case "countdown": return "<!-- " + m.nome + " -->\n" +
'<div class="' + cls + '">' + m.valor + '</div>\n' +
'<div class="' + cls + '-rotulo">' + m.rotulo + '</div>\n' +
"<style>\n  ." + cls + " { font: 800 64px Arial, sans-serif; }\n" +
"  ." + cls + "-rotulo { font: 16px Arial, sans-serif; color: #666; }\n" +
"  ." + cls + ".pulso { animation: " + cls + "-p .38s ease; }\n" +
"  @keyframes " + cls + "-p { 0% { transform: scale(1.35); opacity: .4; } 100% { transform: scale(1); opacity: 1; } }\n</style>\n" +
"<script>\n(function () {\n" +
"  var el = document.querySelector('." + cls + "');\n" +
"  var rotulo = document.querySelector('." + cls + "-rotulo');\n" +
"  var atual = " + m.valor + ";\n" +
"  function mostra() {\n" +
"    el.textContent = atual;\n" +
"    el.classList.remove('pulso'); void el.offsetWidth; el.classList.add('pulso');\n" +
"    if (atual > 0) { atual--; setTimeout(mostra, 520); }\n" +
"    else rotulo.textContent = 'Começou!';\n" +
"  }\n  mostra();\n})();\n<\/script>";

    case "timer": return "<!-- " + m.nome + " -->\n" +
'<div class="' + cls + '" data-segundos="' + m.valor + '">00:00</div>\n' +
'<div class="' + cls + '-rotulo">' + m.rotulo + '</div>\n' +
"<style>\n  ." + cls + " { font: 800 48px Arial, sans-serif; font-variant-numeric: tabular-nums; }\n" +
"  ." + cls + "-rotulo { font: 16px Arial, sans-serif; color: #666; }\n</style>\n" +
"<script>\n(function () {\n" +
"  var el = document.querySelector('." + cls + "');\n" +
"  var total = Number(el.dataset.segundos), inicio = null;\n" +
"  function anima(ts) {\n" +
"    if (!inicio) inicio = ts;\n" +
"    var t = Math.min((ts - inicio) / 2800, 1);\n" +
"    var s = Math.round(total * t);\n" +
"    var mm = String(Math.floor(s / 60)).padStart(2, '0');\n" +
"    var ss = String(s % 60).padStart(2, '0');\n" +
"    el.textContent = mm + ':' + ss;\n" +
"    if (t < 1) requestAnimationFrame(anima);\n" +
"  }\n  requestAnimationFrame(anima);\n})();\n<\/script>";

    case "odo": case "slot": {
      var voltas = m.tipo === "slot" ? 2 : 0;
      return "<!-- " + m.nome + " -->\n" +
'<div class="' + cls + '" data-valor="' + m.valor + '"></div>\n' +
'<div class="' + cls + '-rotulo">' + m.rotulo + '</div>\n' +
"<style>\n" +
"  ." + cls + " { display: flex; font: 800 48px Arial, sans-serif; line-height: 1; font-variant-numeric: tabular-nums; }\n" +
"  ." + cls + " .coluna { height: 1em; overflow: hidden; width: .6em; }\n" +
"  ." + cls + " .tira { display: flex; flex-direction: column; }\n" +
"  ." + cls + " .tira span { height: 1em; line-height: 1; text-align: center; }\n" +
"  ." + cls + " .sep { width: .34em; text-align: center; }\n" +
(m.tipo === "slot" ? "  ." + cls + ".girando .tira { filter: blur(1.6px); }\n" : "") +
"  ." + cls + "-rotulo { font: 16px Arial, sans-serif; color: #666; }\n</style>\n" +
"<script>\n(function () {\n" +
"  var caixa = document.querySelector('." + cls + "');\n" +
"  var texto = Number(caixa.dataset.valor).toLocaleString('pt-BR');\n" +
"  var tiras = [];\n" +
"  texto.split('').forEach(function (ch) {\n" +
"    if (!/\\d/.test(ch)) { caixa.innerHTML += '<span class=\"sep\">' + ch + '</span>'; return; }\n" +
"    var digitos = [];\n" +
"    for (var v = 0; v < " + voltas + "; v++) for (var d = 0; d <= 9; d++) digitos.push(d);\n" +
"    for (var d2 = 0; d2 <= Number(ch); d2++) digitos.push(d2);\n" +
"    var coluna = document.createElement('div'); coluna.className = 'coluna';\n" +
"    var tira = document.createElement('div'); tira.className = 'tira';\n" +
"    tira.innerHTML = digitos.map(function (d) { return '<span>' + d + '</span>'; }).join('');\n" +
"    coluna.appendChild(tira); caixa.appendChild(coluna);\n" +
"    tiras.push({ tira: tira, indice: digitos.length - 1 });\n" +
"  });\n" +
(m.tipo === "slot" ? "  caixa.classList.add('girando');\n" : "") +
"  requestAnimationFrame(function () {\n" +
"    tiras.forEach(function (item, i) {\n" +
"      item.tira.style.transition = 'transform ' + (" + (m.tipo === "slot" ? "1500 + i * 420" : "1300 + i * 140") + ") + 'ms cubic-bezier(.15,.85,.25,1)';\n" +
"      item.tira.style.transform = 'translateY(-' + item.indice + 'em)';\n" +
"    });\n" +
(m.tipo === "slot" ? "    setTimeout(function () { caixa.classList.remove('girando'); }, 1500 + tiras.length * 420);\n" : "") +
"  });\n})();\n<\/script>";
    }

    case "flip": case "slide": case "cascade": {
      var quadros = m.tipo === "flip"
        ? "0% { transform: rotateX(92deg); opacity: 0; } 65% { transform: rotateX(-14deg); opacity: 1; } 100% { transform: rotateX(0); opacity: 1; }"
        : m.tipo === "slide"
        ? "0% { transform: translateY(60%); opacity: 0; } 100% { transform: translateY(0); opacity: 1; }"
        : "0% { transform: translateY(20px) scale(.92); opacity: 0; filter: blur(10px); } 100% { transform: translateY(0) scale(1); opacity: 1; filter: blur(0); }";
      return "<!-- " + m.nome + " -->\n" +
'<div class="' + cls + '" data-valor="' + m.valor + '"></div>\n' +
'<div class="' + cls + '-rotulo">' + m.rotulo + '</div>\n' +
"<style>\n" +
"  ." + cls + " { font: 800 48px Arial, sans-serif; font-variant-numeric: tabular-nums; perspective: 500px; }\n" +
"  ." + cls + " span { display: inline-block; opacity: 0; animation: " + cls + "-entra .65s cubic-bezier(.22,1,.36,1) both; }\n" +
"  @keyframes " + cls + "-entra { " + quadros + " }\n" +
"  ." + cls + "-rotulo { font: 16px Arial, sans-serif; color: #666; }\n</style>\n" +
"<script>\n(function () {\n" +
"  var caixa = document.querySelector('." + cls + "');\n" +
"  var texto = Number(caixa.dataset.valor).toLocaleString('pt-BR');\n" +
"  texto.split('').forEach(function (ch, i) {\n" +
"    var s = document.createElement('span');\n" +
"    s.textContent = ch;\n" +
"    s.style.animationDelay = (i * 140) + 'ms';\n" +
"    caixa.appendChild(s);\n" +
"  });\n})();\n<\/script>";
    }

    case "type": return "<!-- " + m.nome + " -->\n" +
'<div class="' + cls + '" data-texto="' + m.texto + '"><span></span><i></i></div>\n' +
'<div class="' + cls + '-rotulo">' + m.rotulo + '</div>\n' +
"<style>\n" +
"  ." + cls + " { font: 800 44px Arial, sans-serif; font-variant-numeric: tabular-nums; }\n" +
"  ." + cls + " i { display: inline-block; width: 4px; height: .95em; background: #4f46e5; margin-left: 4px; vertical-align: -.08em; animation: " + cls + "-pisca 1s steps(1) infinite; }\n" +
"  @keyframes " + cls + "-pisca { 50% { opacity: 0; } }\n" +
"  ." + cls + "-rotulo { font: 16px Arial, sans-serif; color: #666; }\n</style>\n" +
"<script>\n(function () {\n" +
"  var caixa = document.querySelector('." + cls + "');\n" +
"  var texto = caixa.dataset.texto, span = caixa.querySelector('span'), i = 0;\n" +
"  var timer = setInterval(function () {\n" +
"    span.textContent = texto.slice(0, ++i);\n" +
"    if (i >= texto.length) clearInterval(timer);\n" +
"  }, 105);\n})();\n<\/script>";

    case "bar": case "goal": {
      var ehMeta = m.tipo === "goal";
      return "<!-- " + m.nome + " -->\n" +
'<div class="' + cls + '"' + (ehMeta ? ' data-valor="' + m.valor + '" data-meta="' + m.meta + '"' : ' data-valor="' + m.valor + '"') + '>0%</div>\n' +
'<div class="' + cls + '-trilha"><div class="' + cls + '-barra"></div></div>\n' +
(ehMeta ? '<div class="' + cls + '-meta"></div>\n' : "") +
'<div class="' + cls + '-rotulo">' + m.rotulo + '</div>\n' +
"<style>\n" +
"  ." + cls + " { font: 800 48px Arial, sans-serif; font-variant-numeric: tabular-nums; }\n" +
"  ." + cls + "-trilha { width: 260px; max-width: 100%; height: 14px; border-radius: 999px; background: #e2e6f2; overflow: hidden; margin: 8px 0; }\n" +
"  ." + cls + "-barra { height: 100%; width: 0; border-radius: 999px; background: linear-gradient(90deg,#0e9f6e,#22d3ee); }\n" +
"  ." + cls + "-rotulo, ." + cls + "-meta { font: 16px Arial, sans-serif; color: #666; }\n</style>\n" +
"<script>\n(function () {\n" +
"  var el = document.querySelector('." + cls + "');\n" +
"  var barra = document.querySelector('." + cls + "-barra');\n" +
(ehMeta ? "  var meta = document.querySelector('." + cls + "-meta');\n" : "") +
"  var alvo = Number(el.dataset.valor)" + (ehMeta ? ", total = Number(el.dataset.meta)" : "") + ", inicio = null;\n" +
"  function passo(ts) {\n" +
"    if (!inicio) inicio = ts;\n" +
"    var t = Math.min((ts - inicio) / 1700, 1);\n" +
"    var v = alvo * (1 - Math.pow(1 - t, 3));\n" +
(ehMeta
  ? "    el.textContent = 'R$ ' + Math.round(v).toLocaleString('pt-BR');\n" +
    "    barra.style.width = (v / total * 100) + '%';\n" +
    "    meta.textContent = Math.round(v / total * 100) + '% da meta de R$ ' + total.toLocaleString('pt-BR');\n"
  : "    el.textContent = Math.round(v) + '%';\n    barra.style.width = v + '%';\n") +
"    if (t < 1) requestAnimationFrame(passo);\n" +
"  }\n  requestAnimationFrame(passo);\n})();\n<\/script>";
    }

    case "ring": return "<!-- " + m.nome + " -->\n" +
'<div class="' + cls + '" data-valor="' + m.valor + '">\n' +
'  <svg width="128" height="128" viewBox="0 0 128 128">\n' +
'    <circle cx="64" cy="64" r="52" fill="none" stroke="#e2e6f2" stroke-width="11"/>\n' +
'    <circle class="' + cls + '-anel" cx="64" cy="64" r="52" fill="none" stroke="#0e9f6e" stroke-width="11" stroke-linecap="round" stroke-dasharray="326.7" stroke-dashoffset="326.7"/>\n' +
"  </svg>\n" +
'  <span>0%</span>\n</div>\n' +
'<div class="' + cls + '-rotulo">' + m.rotulo + '</div>\n' +
"<style>\n" +
"  ." + cls + " { position: relative; width: 128px; height: 128px; }\n" +
"  ." + cls + " svg { transform: rotate(-90deg); }\n" +
"  ." + cls + " span { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font: 800 28px Arial, sans-serif; }\n" +
"  ." + cls + "-rotulo { font: 16px Arial, sans-serif; color: #666; }\n</style>\n" +
"<script>\n(function () {\n" +
"  var caixa = document.querySelector('." + cls + "');\n" +
"  var anel = caixa.querySelector('." + cls + "-anel'), span = caixa.querySelector('span');\n" +
"  var alvo = Number(caixa.dataset.valor), C = 326.7, inicio = null;\n" +
"  function passo(ts) {\n" +
"    if (!inicio) inicio = ts;\n" +
"    var t = Math.min((ts - inicio) / 1700, 1);\n" +
"    var v = alvo * (1 - Math.pow(1 - t, 3));\n" +
"    span.textContent = Math.round(v) + '%';\n" +
"    anel.style.strokeDashoffset = C * (1 - v / 100);\n" +
"    if (t < 1) requestAnimationFrame(passo);\n" +
"  }\n  requestAnimationFrame(passo);\n})();\n<\/script>";

    case "pricedrop": return "<!-- " + m.nome + " -->\n" +
'<div class="' + cls + '" data-de="' + m.de + '" data-para="' + m.valor + '">\n' +
'  <span class="' + cls + '-selo">−40%</span>\n' +
'  <div class="' + cls + '-antigo"></div>\n' +
'  <div class="' + cls + '-novo"></div>\n' +
'  <div class="' + cls + '-rotulo">' + m.rotulo + '</div>\n</div>\n' +
"<style>\n" +
"  ." + cls + " { position: relative; display: inline-block; font-family: Arial, sans-serif; }\n" +
"  ." + cls + "-selo { position: absolute; top: -8px; right: -14px; background: #e02424; color: #fff; font-weight: 800; border-radius: 999px; padding: 5px 12px; }\n" +
"  ." + cls + "-antigo { color: #888; text-decoration: line-through; font-size: 20px; }\n" +
"  ." + cls + "-novo { color: #0e9f6e; font-weight: 800; font-size: 48px; font-variant-numeric: tabular-nums; }\n" +
"  ." + cls + "-rotulo { color: #666; }\n</style>\n" +
"<script>\n(function () {\n" +
"  var caixa = document.querySelector('." + cls + "');\n" +
"  var de = Number(caixa.dataset.de), para = Number(caixa.dataset.para);\n" +
"  var real = function (v) { return 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };\n" +
"  caixa.querySelector('." + cls + "-antigo').textContent = real(de);\n" +
"  var novo = caixa.querySelector('." + cls + "-novo'), inicio = null;\n" +
"  function passo(ts) {\n" +
"    if (!inicio) inicio = ts;\n" +
"    var t = Math.min((ts - inicio) / 1600, 1);\n" +
"    novo.textContent = real(de + (para - de) * (1 - Math.pow(1 - t, 3)));\n" +
"    if (t < 1) requestAnimationFrame(passo);\n" +
"  }\n  requestAnimationFrame(passo);\n})();\n<\/script>";

    case "chart": {
      var alturas = [38,52,44,66,58,84], meses = ["jan","fev","mar","abr","mai","jun"];
      var cols = alturas.map(function(h, i){
        return '    <div class="' + cls + '-col"><i style="--h:' + h + '%; transition-delay:' + (i*110) + 'ms"></i><small>' + meses[i] + '</small></div>';
      }).join("\n");
      return "<!-- " + m.nome + " -->\n" +
'<div class="' + cls + '" data-valor="' + m.valor + '">\n' +
'  <div class="' + cls + '-total">R$ 0</div>\n' +
'  <div class="' + cls + '-grafico">\n' + cols + "\n  </div>\n" +
'  <div class="' + cls + '-rotulo">' + m.rotulo + '</div>\n</div>\n' +
"<style>\n" +
"  ." + cls + " { font-family: Arial, sans-serif; }\n" +
"  ." + cls + "-total { font-weight: 800; font-size: 40px; font-variant-numeric: tabular-nums; }\n" +
"  ." + cls + "-grafico { display: flex; align-items: flex-end; gap: 10px; height: 90px; margin: 8px 0; }\n" +
"  ." + cls + "-col { display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 5px; height: 100%; }\n" +
"  ." + cls + "-col i { display: block; width: 26px; height: 0; border-radius: 6px 6px 2px 2px; background: linear-gradient(180deg,#22d3ee,#0e9f6e); transition: height 1s cubic-bezier(.22,1,.36,1); }\n" +
"  ." + cls + ".ativo ." + cls + "-col i { height: var(--h); }\n" +
"  ." + cls + "-col small { color: #888; }\n" +
"  ." + cls + "-rotulo { color: #666; }\n</style>\n" +
"<script>\n(function () {\n" +
"  var caixa = document.querySelector('." + cls + "');\n" +
"  var total = caixa.querySelector('." + cls + "-total');\n" +
"  var alvo = Number(caixa.dataset.valor), inicio = null;\n" +
"  requestAnimationFrame(function () { caixa.classList.add('ativo'); });\n" +
"  function passo(ts) {\n" +
"    if (!inicio) inicio = ts;\n" +
"    var t = Math.min((ts - inicio) / 1700, 1);\n" +
"    total.textContent = 'R$ ' + Math.round(alvo * (1 - Math.pow(1 - t, 3))).toLocaleString('pt-BR');\n" +
"    if (t < 1) requestAnimationFrame(passo);\n" +
"  }\n  requestAnimationFrame(passo);\n})();\n<\/script>";
    }

    case "stat": return "<!-- " + m.nome + " -->\n" +
'<div class="' + cls + '" data-valor="' + m.valor + '">\n' +
'  <div class="' + cls + '-ico">' + ICONES[m.icone] + '</div>\n' +
"  <div>\n" +
'    <div class="' + cls + '-rotulo">' + m.rotulo + '</div>\n' +
'    <div class="' + cls + '-valor">0</div>\n' +
'    <div class="' + cls + '-delta">▲ ' + m.delta + '</div>\n' +
"  </div>\n</div>\n" +
"<style>\n" +
"  ." + cls + " { display: flex; align-items: center; gap: 14px; font-family: Arial, sans-serif; border: 1px solid #e2e6f2; border-radius: 14px; padding: 14px 16px; max-width: 320px; }\n" +
"  ." + cls + "-ico { width: 48px; height: 48px; border-radius: 13px; background: #e0f2f7; color: #0891b2; display: flex; align-items: center; justify-content: center; }\n" +
"  ." + cls + "-ico svg { width: 25px; height: 25px; stroke: currentColor; fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }\n" +
"  ." + cls + "-rotulo { color: #666; font-size: 14px; }\n" +
"  ." + cls + "-valor { font-weight: 800; font-size: 26px; font-variant-numeric: tabular-nums; }\n" +
"  ." + cls + "-delta { color: #0e9f6e; font-weight: 700; font-size: 13px; }\n</style>\n" +
"<script>\n(function () {\n" +
"  var caixa = document.querySelector('." + cls + "');\n" +
"  var el = caixa.querySelector('." + cls + "-valor');\n" +
"  var alvo = Number(caixa.dataset.valor), inicio = null;\n" +
"  function passo(ts) {\n" +
"    if (!inicio) inicio = ts;\n" +
"    var t = Math.min((ts - inicio) / 1700, 1);\n" +
"    var v = alvo * (1 - Math.pow(1 - t, 3));\n" +
"    el.textContent = " + fmtJs(m) + ";\n" +
"    if (t < 1) requestAnimationFrame(passo);\n" +
"  }\n  requestAnimationFrame(passo);\n})();\n<\/script>";

    case "stars": return "<!-- " + m.nome + " -->\n" +
'<div class="' + cls + '" data-valor="' + m.valor + '">\n' +
'  <div class="' + cls + '-nota">0,0</div>\n' +
'  <div class="' + cls + '-estrelas"><span>★</span><span>★</span><span>★</span><span>★</span><span>★</span></div>\n' +
'  <div class="' + cls + '-rotulo">' + m.rotulo + '</div>\n</div>\n' +
"<style>\n" +
"  ." + cls + " { font-family: Arial, sans-serif; }\n" +
"  ." + cls + "-nota { font-weight: 800; font-size: 48px; }\n" +
"  ." + cls + "-estrelas span { font-size: 32px; color: #d8dce8; transition: color .3s ease, transform .3s ease; display: inline-block; }\n" +
"  ." + cls + "-estrelas span.acesa { color: #f59e0b; transform: scale(1.15); }\n" +
"  ." + cls + "-rotulo { color: #666; }\n</style>\n" +
"<script>\n(function () {\n" +
"  var caixa = document.querySelector('." + cls + "');\n" +
"  var nota = caixa.querySelector('." + cls + "-nota');\n" +
"  var alvo = Number(caixa.dataset.valor), inicio = null;\n" +
"  caixa.querySelectorAll('." + cls + "-estrelas span').forEach(function (s, i) {\n" +
"    setTimeout(function () { s.classList.add('acesa'); }, 250 + i * 260);\n" +
"  });\n" +
"  function passo(ts) {\n" +
"    if (!inicio) inicio = ts;\n" +
"    var t = Math.min((ts - inicio) / 1500, 1);\n" +
"    nota.textContent = (alvo * (1 - Math.pow(1 - t, 3))).toFixed(1).replace('.', ',');\n" +
"    if (t < 1) requestAnimationFrame(passo);\n" +
"  }\n  requestAnimationFrame(passo);\n})();\n<\/script>";

    case "live": return "<!-- " + m.nome + " -->\n" +
'<div class="' + cls + '" data-valor="' + m.valor + '">\n' +
'  <div class="' + cls + '-topo"><i></i> AO VIVO</div>\n' +
'  <div class="' + cls + '-valor">' + m.valor + '</div>\n' +
'  <div class="' + cls + '-rotulo">' + m.rotulo + '</div>\n' +
'  <div class="' + cls + '-delta">▲ 4 agora</div>\n</div>\n' +
"<style>\n" +
"  ." + cls + " { font-family: Arial, sans-serif; }\n" +
"  ." + cls + "-topo { display: flex; align-items: center; gap: 8px; color: #666; font-weight: 700; font-size: 14px; }\n" +
"  ." + cls + "-topo i { width: 11px; height: 11px; border-radius: 50%; background: #0e9f6e; animation: " + cls + "-pulso 1.4s ease infinite; }\n" +
"  @keyframes " + cls + "-pulso { 0% { box-shadow: 0 0 0 0 rgba(14,159,110,.5); } 70% { box-shadow: 0 0 0 10px transparent; } 100% { box-shadow: 0 0 0 0 transparent; } }\n" +
"  ." + cls + "-valor { font-weight: 800; font-size: 48px; font-variant-numeric: tabular-nums; }\n" +
"  ." + cls + "-rotulo { color: #666; }\n" +
"  ." + cls + "-delta { color: #0e9f6e; font-weight: 700; font-size: 14px; }\n" +
"  ." + cls + "-delta.caiu { color: #e02424; }\n</style>\n" +
"<script>\n(function () {\n" +
"  var caixa = document.querySelector('." + cls + "');\n" +
"  var el = caixa.querySelector('." + cls + "-valor');\n" +
"  var delta = caixa.querySelector('." + cls + "-delta');\n" +
"  var atual = Number(caixa.dataset.valor);\n" +
"  setInterval(function () {\n" +
"    var mudanca = Math.floor(Math.random() * 16) - 6 || 3;\n" +
"    atual = Math.max(120, atual + mudanca);\n" +
"    el.textContent = atual.toLocaleString('pt-BR');\n" +
"    delta.textContent = (mudanca > 0 ? '▲ ' : '▼ ') + Math.abs(mudanca) + ' agora';\n" +
"    delta.classList.toggle('caiu', mudanca < 0);\n" +
"  }, 1700);\n})();\n<\/script>";

    case "likes": return "<!-- " + m.nome + " -->\n" +
'<div class="' + cls + '" data-valor="' + m.valor + '">\n' +
'  <button class="' + cls + '-btn" type="button" aria-label="Curtir">\n' +
'    <svg viewBox="0 0 24 24"><path d="M12 20.5S3.5 15.4 3.5 9.6A4.6 4.6 0 0 1 12 6.7a4.6 4.6 0 0 1 8.5 2.9c0 5.8-8.5 10.9-8.5 10.9Z"/></svg>\n' +
"  </button>\n" +
'  <div class="' + cls + '-valor">' + fmt(m.valor) + '</div>\n' +
'  <div class="' + cls + '-rotulo">' + m.rotulo + '</div>\n</div>\n' +
"<style>\n" +
"  ." + cls + " { font-family: Arial, sans-serif; }\n" +
"  ." + cls + "-btn { border: 0; background: transparent; cursor: pointer; padding: 8px; }\n" +
"  ." + cls + "-btn svg { width: 44px; height: 44px; fill: transparent; stroke: #e0245e; stroke-width: 1.8; transition: fill .25s ease; }\n" +
"  ." + cls + "-btn.curtido svg { fill: #e0245e; }\n" +
"  ." + cls + "-valor { font-weight: 800; font-size: 40px; font-variant-numeric: tabular-nums; }\n" +
"  ." + cls + "-rotulo { color: #666; }\n</style>\n" +
"<script>\n(function () {\n" +
"  var caixa = document.querySelector('." + cls + "');\n" +
"  var btn = caixa.querySelector('." + cls + "-btn');\n" +
"  var el = caixa.querySelector('." + cls + "-valor');\n" +
"  var total = Number(caixa.dataset.valor), curtido = false;\n" +
"  btn.addEventListener('click', function () {\n" +
"    curtido = !curtido;\n" +
"    total += curtido ? 1 : -1;\n" +
"    btn.classList.toggle('curtido', curtido);\n" +
"    el.textContent = total.toLocaleString('pt-BR');\n" +
"    btn.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.35)' }, { transform: 'scale(1)' }], { duration: 420 });\n" +
"  });\n})();\n<\/script>";

    case "confetti": return "<!-- " + m.nome + " -->\n" +
'<div class="' + cls + '" data-valor="' + m.valor + '">\n' +
'  <div class="' + cls + '-valor">0</div>\n' +
'  <div class="' + cls + '-rotulo">' + m.rotulo + '</div>\n</div>\n' +
"<style>\n" +
"  ." + cls + " { position: relative; overflow: hidden; font-family: Arial, sans-serif; padding: 30px; }\n" +
"  ." + cls + "-valor { font-weight: 800; font-size: 48px; font-variant-numeric: tabular-nums; }\n" +
"  ." + cls + "-rotulo { color: #666; }\n" +
"  ." + cls + " .confete { position: absolute; left: 50%; top: 46%; width: 8px; height: 8px; border-radius: 2px; pointer-events: none; }\n</style>\n" +
"<script>\n(function () {\n" +
"  var caixa = document.querySelector('." + cls + "');\n" +
"  var el = caixa.querySelector('." + cls + "-valor');\n" +
"  var alvo = Number(caixa.dataset.valor), inicio = null;\n" +
"  function estoura() {\n" +
"    var cores = ['#4f46e5','#db2777','#f59e0b','#0e9f6e','#0891b2'];\n" +
"    for (var i = 0; i < 28; i++) {\n" +
"      var p = document.createElement('span');\n" +
"      p.className = 'confete';\n" +
"      p.style.background = cores[i % cores.length];\n" +
"      caixa.appendChild(p);\n" +
"      var ang = Math.random() * Math.PI * 2, dist = 70 + Math.random() * 110;\n" +
"      var anim = p.animate([\n" +
"        { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },\n" +
"        { transform: 'translate(' + Math.cos(ang) * dist + 'px,' + (Math.sin(ang) * dist + 60) + 'px) rotate(360deg)', opacity: 0 }\n" +
"      ], { duration: 1100, easing: 'cubic-bezier(.17,.84,.44,1)' });\n" +
"      anim.onfinish = (function (peca) { return function () { peca.remove(); }; })(p);\n" +
"    }\n  }\n" +
"  function passo(ts) {\n" +
"    if (!inicio) inicio = ts;\n" +
"    var t = Math.min((ts - inicio) / 1600, 1);\n" +
"    el.textContent = Math.round(alvo * (1 - Math.pow(1 - t, 3))).toLocaleString('pt-BR');\n" +
"    if (t < 1) requestAnimationFrame(passo); else estoura();\n" +
"  }\n  requestAnimationFrame(passo);\n})();\n<\/script>";

    default: return snippetContador(m);
  }
}

/* ================= interface ================= */
var grade = document.getElementById("grade");
var estados = {};
var filtroAtual = "todos";
var buscaAtual = "";

function normalizar(s){
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
function tocar(st){
  cancelar(st);
  st.jaTocou = true;
  st.tocar();
}
var toastTimer = 0;
function mostrarToast(msg){
  var toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ toast.classList.remove("show"); }, 2400);
}
function copiarTexto(texto, aoCopiar){
  function reserva(){
    var ta = document.createElement("textarea");
    ta.value = texto;
    ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); aoCopiar(); }
    catch (e) { mostrarToast("Não consegui copiar — abra “Ver código” e copie manualmente."); }
    ta.remove();
  }
  if (navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(texto).then(aoCopiar, reserva);
  } else reserva();
}

MODELOS.forEach(function(m){
  var card = el("article","card");
  card.style.setProperty("--cat", corCat(m.cat));
  card.dataset.id = m.id;

  var head = el("div","card-head");
  head.appendChild(el("span","tag", nomeCat(m.cat)));
  var btnRepetir = el("button","replay");
  btnRepetir.type = "button";
  btnRepetir.setAttribute("aria-label", "Repetir animação de " + m.nome);
  btnRepetir.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>Repetir';
  head.appendChild(btnRepetir);
  card.appendChild(head);

  card.appendChild(el("h2", null, m.nome));
  card.appendChild(el("p","desc", m.desc));

  var palco = el("div","stage");
  palco.style.setProperty("--cat", corCat(m.cat));
  card.appendChild(palco);

  var acoes = el("div","card-actions");
  var btnCopiar = el("button","btn-copy");
  btnCopiar.type = "button";
  btnCopiar.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>Copiar código';
  var btnCodigo = el("button","btn-code","Ver código");
  btnCodigo.type = "button";
  btnCodigo.setAttribute("aria-expanded","false");
  acoes.appendChild(btnCopiar);
  acoes.appendChild(btnCodigo);
  card.appendChild(acoes);

  var caixaCodigo = el("div","code-box");
  var pre = el("pre");
  caixaCodigo.appendChild(pre);
  card.appendChild(caixaCodigo);

  grade.appendChild(card);

  var st = { m:m, palco:palco, card:card, raf:0, timers:[], intervalo:0, jaTocou:false, tocar:null };
  st.tocar = montarDemo(st);
  estados[m.id] = st;

  btnRepetir.addEventListener("click", function(){
    btnRepetir.classList.remove("spinning");
    void btnRepetir.offsetWidth;
    btnRepetir.classList.add("spinning");
    tocar(st);
  });
  btnCopiar.addEventListener("click", function(){
    copiarTexto(codigoDoModelo(m), function(){
      mostrarToast("Código de “" + m.nome + "” copiado!");
    });
  });
  btnCodigo.addEventListener("click", function(){
    var aberto = caixaCodigo.classList.toggle("open");
    if (aberto && !pre.textContent) pre.textContent = codigoDoModelo(m);
    btnCodigo.textContent = aberto ? "Ocultar código" : "Ver código";
    btnCodigo.setAttribute("aria-expanded", aberto ? "true" : "false");
  });
});

document.getElementById("hs-modelos").textContent = MODELOS.length;

/* filtros */
var caixaFiltros = document.getElementById("filtros");
function criarChip(id, nome, cor){
  var chip = el("button","chip");
  chip.type = "button";
  chip.dataset.filtro = id;
  chip.setAttribute("aria-pressed", id === "todos" ? "true" : "false");
  if (cor){
    var dot = el("span","dot");
    dot.style.setProperty("--cat", cor);
    chip.appendChild(dot);
  }
  chip.appendChild(document.createTextNode(nome));
  chip.addEventListener("click", function(){
    filtroAtual = id;
    caixaFiltros.querySelectorAll(".chip").forEach(function(c){
      c.setAttribute("aria-pressed", c.dataset.filtro === id ? "true" : "false");
    });
    aplicarFiltro();
  });
  caixaFiltros.appendChild(chip);
}
criarChip("todos", "Todos", null);
CATEGORIAS.forEach(function(c){ criarChip(c.id, c.nome, c.cor); });

function aplicarFiltro(){
  var visiveis = 0;
  MODELOS.forEach(function(m){
    var st = estados[m.id];
    var texto = normalizar(m.nome + " " + m.desc + " " + nomeCat(m.cat) + " " + (m.rotulo || ""));
    var mostra = (filtroAtual === "todos" || m.cat === filtroAtual) &&
                 (!buscaAtual || texto.indexOf(buscaAtual) !== -1);
    st.card.style.display = mostra ? "" : "none";
    if (mostra) visiveis++;
  });
  document.getElementById("contador-modelos").innerHTML =
    "Mostrando <b>" + visiveis + "</b> de <b>" + MODELOS.length + "</b> modelos";
  document.getElementById("vazio").classList.toggle("show", visiveis === 0);
}
document.getElementById("busca").addEventListener("input", function(e){
  buscaAtual = normalizar(e.target.value.trim());
  aplicarFiltro();
});
aplicarFiltro();

/* anima quando o cartão aparece na tela */
if ("IntersectionObserver" in window){
  var observador = new IntersectionObserver(function(entradas){
    entradas.forEach(function(en){
      if (en.isIntersecting){
        var st = estados[en.target.dataset.id];
        if (st && !st.jaTocou) tocar(st);
      }
    });
  }, { threshold: 0.3 });
  MODELOS.forEach(function(m){ observador.observe(estados[m.id].card); });
} else {
  MODELOS.forEach(function(m){ tocar(estados[m.id]); });
}

document.getElementById("repetir-todos").addEventListener("click", function(){
  var visiveis = MODELOS.filter(function(m){ return estados[m.id].card.style.display !== "none"; });
  visiveis.forEach(function(m, i){
    setTimeout(function(){ tocar(estados[m.id]); }, i * 110);
  });
  mostrarToast("Repetindo " + visiveis.length + " animações…");
});

/* tema claro/escuro */
var btnTema = document.getElementById("tema");
function atualizarRotuloTema(){
  var escuro = document.documentElement.getAttribute("data-theme") === "dark";
  document.getElementById("tema-txt").textContent = escuro ? "Tema claro" : "Tema escuro";
}
btnTema.addEventListener("click", function(){
  var atual = document.documentElement.getAttribute("data-theme");
  document.documentElement.setAttribute("data-theme", atual === "dark" ? "light" : "dark");
  atualizarRotuloTema();
});
atualizarRotuloTema();
