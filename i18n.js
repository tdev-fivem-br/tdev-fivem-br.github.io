// T DEV - troca automatica pra ingles (navegador fora do portugues) + botao PT/EN
(function(){
var EN={
"Armas":"Weapons","Coleção ONI":"ONI Collection","Kit Dragon":"Dragon Kit","Sniper, G3, pistola e espada. Efeitos animados, modelagem e texturas feitas no Blender, prontos para FiveM.":"Sniper, G3, pistol and sword. Animated effects, modeling and textures made in Blender, ready for FiveM.","Dragon Diamante":"Dragon Diamond","Dragão de energia enrolado na arma, boca cuspindo fogo e choque animado.":"Energy dragon coiled around the gun, fire-breathing mouth and animated lightning.","Textura de diamante lapidado com choque animado em volta.":"Cut-diamond texture with animated lightning around it.","12 kits com fuzil, pistola e faca. Texturas, cores e raios animados feitos por T DEV, prontos para FiveM.":"12 kits with rifle, pistol and knife. Textures, colors and animated lightning by T DEV, ready for FiveM.","🔊 Ver com som":"🔊 Watch with sound","Trovão":"Thunder","Diamante":"Diamond","Tóxico":"Toxic","Galáxia":"Galaxy","Fogo":"Fire","Tigre":"Tiger","Dragão":"Dragon","Rosa":"Pink","Brasa":"Ember","Colômbia":"Colombia","Eterno":"Eternal","Azul elétrico com raios em volta das três armas.":"Electric blue with lightning around all three weapons.","Colorido, com brilho de pedra lapidada.":"Multicolor with a cut-gem shine.","Verde neon com listras pretas.":"Neon green with black stripes.","Vermelho e roxo com raios vermelhos.":"Red and purple with red lightning.","Camuflado laranja com raios em chamas.":"Orange camo with blazing lightning.","Dourado e preto com raios amarelos.":"Gold and black with yellow lightning.","Escamas em roxo e ciano.":"Purple and cyan scales.","Rosa neon com fundo escuro.":"Neon pink on dark.","Preto com linhas vermelhas em brasa.":"Black with glowing red lines.","Azul e branco, com laser e empunhadura.":"Blue and white, with laser and grip.","Amarelo, azul e vermelho, com laser e empunhadura.":"Yellow, blue and red, with laser and grip.","Homenagem ao Lil Jeff, com asas de anjo.":"A tribute to Lil Jeff, with angel wings.",
"Serviços":"Services","Projetos":"Projects","Sistemas":"Systems","Contato":"Contact",
"Desenvolvimento FiveM • T DEV":"FiveM Development • T DEV","Seu servidor":"Your server","no próximo nível.":"to the next level.",
"Scripts, interfaces, bases completas e addons para FiveM. Sistemas feitos sob medida para vRP / Creative, com visual moderno e otimização de verdade.":"Scripts, interfaces, full server bases and addons for FiveM. Custom-made systems for vRP / Creative, with modern design and real optimization.",
"Ver projetos":"See projects","Fazer orçamento":"Get a quote","Scripts e sistemas":"Scripts & systems","Bases trabalhadas":"Server bases built","Sob medida":"Custom-made",
"Hub do Servidor":"Server Hub","Painel de Organização":"Organization Panel","Banco":"Bank","Concessionária":"Dealership","Garagem":"Garage","Inventário":"Inventory","Armas Raras":"Rare Weapons","Tela de Morte":"Death Screen","Menu de Emotes":"Emote Menu","Perfil + Molduras":"Profile + Frames","PVP / Arenas":"PVP / Arenas","Central de Ajuda":"Help Center",
"O que eu faço":"What I do","Do script simples à base inteira — tudo adaptado ao seu servidor.":"From a simple script to a whole base — everything tailored to your server.",
"Scripts sob medida":"Custom scripts","Sistemas novos ou adaptação de scripts para a sua base vRP / Creative.":"New systems or script adaptation for your vRP / Creative base.",
"Interfaces (NUI)":"Interfaces (NUI)","HUDs, painéis, inventários, lojas e telas com visual moderno e animado.":"HUDs, panels, inventories, shops and screens with a modern, animated look.",
"Bases completas":"Full bases","Montagem, correção e otimização de bases inteiras, prontas para abrir.":"Building, fixing and optimizing whole server bases, ready to launch.",
"Carros, armas, roupas e props — texturas, metas e correções no Blender.":"Cars, weapons, clothing and props — textures, metas and fixes in Blender.",
"Projeto recente":"Recent project","Servidor de Roleplay — Portugal 🇵🇹":"Roleplay Server — Portugal 🇵🇹",
"Projeto desenvolvido recentemente para um cliente de Portugal: identidade visual completa e sistemas sob medida, do menu principal à garagem, inventário, loja de skins e central de ajuda — tudo integrado à base vRP do servidor, com o mesmo padrão visual em todas as telas.":"Recently developed for a client in Portugal: full visual identity and custom systems, from the main menu to the garage, inventory, skin shop and help center — all integrated into the server's vRP base, with the same visual standard on every screen.",
"Base vRP":"vRP Base","Criação completa":"Built from scratch","Interfaces entregues":"Interfaces delivered","Identidade":"Identity","Visual unificado":"Unified design","Otimizado":"Optimized","Leve e estável":"Light and stable",
"Menu principal do servidor: VIPs e ofertas com contagem regressiva, Battle Pass, rankings, painel da organização, Armas Raras e PVP — tudo num só lugar.":"Main server menu: VIPs and offers with countdown, Battle Pass, rankings, organization panel, Rare Weapons and PVP — all in one place.",
"Loja":"Shop","Painel da Organização":"Organization Panel",
"Painel de facções e polícia com banner e cor próprios de cada org, ranking de farm, meta de tempo, banco, membros, recrutamento e VIP da organização.":"Gang and police panel with each org's own banner and color, farm ranking, time goals, bank, members, recruiting and organization VIP.",
"Facções":"Gangs","Polícia":"Police",
"Banco com a identidade da cidade: saldo, saque, depósito, transferência, multas e histórico de transações, com fundo escuro e brilho nas bordas.":"Bank with the city's identity: balance, withdraw, deposit, transfer, fines and transaction history, with a dark background and glowing edges.",
"Economia":"Economy","Vitrine 3D de skins: gira a arma com o mouse, zoom, categorias e compra segurando ENTER.":"3D skin showcase: rotate the weapon with the mouse, zoom, categories and buy by holding ENTER.",
"Mais de 700 veículos em categorias, busca, ficha técnica, escolha de cor, test drive e compra — com prévia do carro girando no showroom.":"700+ vehicles in categories, search, specs, color picker, test drive and purchase — with a rotating car preview in the showroom.",
"Veículos":"Vehicles","Garagem com prévia grande do veículo, status de chassi/motor/gasolina, favoritos, taxa, transferir e vender.":"Garage with a large vehicle preview, chassis/engine/fuel status, favorites, fees, transfer and sell.",
"Inventário com o personagem em destaque no meio, hotbar, proximidade e coleção de itens.":"Inventory with the character featured in the middle, hotbar, nearby items and item collection.",
"Itens":"Items","HUD + Props personalizados":"HUD + Custom props","HUD minimalista com status e informações do servidor, e props 3D com a identidade visual da cidade.":"Minimal HUD with status and server info, plus 3D props with the city's visual identity.",
"Ferramenta de ajuda com pesquisa, tutoriais e chamados direto para administração, polícia, paramédico e mecânico.":"Help tool with search, tutorials and tickets straight to admins, police, paramedics and mechanics.",
"Suporte":"Support","Perfil do Jogador + Molduras Animadas":"Player Profile + Animated Frames",
"Card de perfil estilo Discord: foto, horas jogadas, redes sociais e descrição. Molduras animadas (neon, fogo, Natal, ceifador), efeitos combináveis e cor personalizada liberada por VIP.":"Discord-style profile card: photo, hours played, social media and bio. Animated frames (neon, fire, Christmas, reaper), combinable effects and a custom color unlocked by VIP.",
"Perfil":"Profile","Animações":"Animations",
"Tela de morte temática com personagem animado, contador para renascer e chamado de médico — tempo configurável por VIP.":"Themed death screen with an animated character, respawn countdown and medic call — timer configurable by VIP.",
"Mais de 2.000 animações com busca, categorias, favoritos, atalhos e prévia — com o visual da cidade.":"2,000+ animations with search, categories, favorites, shortcuts and preview — with the city's look.",
"Alertas de Status":"Status Alerts","Aviso de fome e sede em tela cheia com barra de vida e efeito visual, integrado à HUD.":"Full-screen hunger and thirst warning with a health bar and visual effect, integrated into the HUD.",
"Já desenvolvidos":"Already built",
"HUD completa (vida, colete, fome, sede, velocímetro, rádio)":"Full HUD (health, armor, hunger, thirst, speedometer, radio)",
"Tela de morte personalizada + timer configurável por VIP":"Custom death screen + VIP-configurable timer",
"Sistema de VIP com painel de criação":"VIP system with a creation panel","Painel /criador (lojas, baús, pontos, ofertas do hub)":"/criador panel (shops, stashes, points, hub offers)",
"Garagens com painel de edição in-game":"Garages with in-game editing panel","Inventário com preview do personagem":"Inventory with character preview",
"Loja de roupas com cancelamento seguro":"Clothing shop with safe cancel","Sistema de registro / documentos":"Registration / ID system",
"Armas com validade e skins raras":"Weapons with expiration and rare skins","Menu PVP e modos de jogo":"PVP menu and game modes",
"Anticheat próprio":"Custom anticheat","Drones, barricadas, cofres e muito mais":"Drones, barricades, safes and much more",
"Ferramentas":"Tools","Bora tirar sua ideia do papel?":"Let's bring your idea to life?","Chama no Discord e faz seu orçamento sem compromisso.":"Hit me up on Discord for a free quote.",
"Entrar no Discord":"Join Discord","T DEV — Desenvolvimento FiveM":"T DEV — FiveM Development","Desenvolvimento FiveM":"FiveM Development","Desenvolvimento":"Development"
};
var PT={};for(var k in EN)PT[EN[k]]=k;
window.__tdevDigita2=function(){return lang==="en"?"FiveM Development":"Desenvolvimento FiveM"};
var lang=localStorage&&(function(){try{return localStorage.getItem("tdev_lang")}catch(e){}})()||((navigator.language||"pt").toLowerCase().indexOf("pt")===0?"pt":"en");
function aplicar(){
  var mapa=lang==="en"?EN:PT;var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var n;
  while(n=w.nextNode()){var t=n.nodeValue.trim();if(t&&mapa[t]&&!n.parentElement.closest('#digita2'))n.nodeValue=n.nodeValue.replace(t,mapa[t]);}
  document.documentElement.lang=lang==="en"?"en":"pt-BR";var b=document.getElementById("lang");if(b)b.textContent=lang==="en"?"PT":"EN";
}
document.addEventListener("DOMContentLoaded",function(){
  var nav=document.querySelector("nav .wrap"),btn=document.createElement("button");btn.id="lang";btn.className="btn btn-g";btn.style.cssText="padding:8px 12px;margin-left:10px;cursor:pointer;background:none;font-family:inherit";
  btn.onclick=function(){lang=lang==="en"?"pt":"en";try{localStorage.setItem("tdev_lang",lang)}catch(e){}aplicar()};
  var d=nav.querySelector('a.btn');d.parentElement.insertBefore(btn,d.nextSibling);aplicar();
});
})();
