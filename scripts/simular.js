import fs from 'fs';
import * as G from '../src/game/engine.js';
const c = JSON.parse(fs.readFileSync('src/data/conteudo.json'));
let s = 7; const rnd = () => ((s = (s * 48271) % 2147483647) / 2147483647);
const N = 20000;
for (const [nome, pp, pn, inf] of [['todos acertam',1,1,true],['todos erram',0,0,true],['periferia acerta, nobre erra',1,0,true],['acaso 25%',.25,.25,true],['so debate',.5,.5,false]]) {
  let nobre = 0, rod = 0, jog=0;
  for (let i = 0; i < N; i++) {
    let p = G.novaPartida(Array.from({length:6},()=>({nome:'',integrantes:''})), { influencia: inf }, rnd);
    while (!p.fim) {
      p = G.sortearJogada(p, c, rnd);
      const prob = G.timeDaVez(p).area === 'nobre' ? pn : pp;
      const ok = rnd() < prob;
      p = G.responder(p, p.jogada.opcoes.findIndex(o => o.certa === ok));
      p = G.aplicarJogada(p);
      if (p.historico.length > 2000) throw new Error('loop');
    }
    const v = G.ranking(p.times)[0];
    if (v.area === 'nobre') nobre++;
    rod += p.rodada; jog+=p.historico.length;
  }
  console.log(nome, 'vence area nobre:', (100*nobre/N).toFixed(1)+'%', 'rodadas', (rod/N).toFixed(1), 'jogadas', (jog/N).toFixed(1));
}
