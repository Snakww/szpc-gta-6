// OBJETIVO: dar comportamento ao site do GTA VI com JavaScript.

// Passos:
// 1. MENU QUE SOME AO ROLAR
//    - achar o menu no HTML
//    - escutar o evento de rolagem da janela
//    - se a página desceu mais de 50px, adicionar a classe "menu-rolado"
//    - se voltou pro topo, remover a classe

// 2. BLOCOS QUE APARECEM
//    - achar todos os elementos com a classe "aparecer"
//    - avisar quando cada um entrar na tela
//    - ao entrar, adicionar a classe "visivel"

// 3. VÍDEO QUE ANDA COM O SCROLL
//    - achar o vídeo da capa
//    - prender a capa na tela enquanto a pessoa rola
//    - sumir com o conteúdo da capa e revelar o vídeo
//    - avançar o tempo do vídeo conforme o scroll// OBJETIVO: dar comportamento ao site do GTA VI com JavaScript.

// Passos:
// 1. MENU QUE SOME AO ROLAR
//    - achar o menu no HTML
//    - escutar o evento de rolagem da janela
//    - se a página desceu mais de 50px, adicionar a classe "menu-rolado"
//    - se voltou pro topo, remover a classe

// 2. BLOCOS QUE APARECEM
//    - achar todos os elementos com a classe "aparecer"
//    - avisar quando cada um entrar na tela
//    - ao entrar, adicionar a classe "visivel"

// 3. VÍDEO QUE ANDA COM O SCROLL
//    - achar o vídeo da capa
//    - prender a capa na tela enquanto a pessoa rola
//    - sumir com o conteúdo da capa e revelar o vídeo
//    - avançar o tempo do vídeo conforme o scroll

//-------------------------------------------------

const menu = document.getElementById("menu");
const blocos = document.querySelectorAll(".aparecer")
const video = document.querySelector(".capa-video");

window.addEventListener("scroll",
    function () {


        if (window.scrollY > 50) {
            menu.classList.add("menu-rolado");
        } else {
            menu.classList.remove("menu-rolado");
        }


    })

const observador = new IntersectionObserver(function (entradas) {
    console.log("alguma coisa cruzou a tela");

    entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel")
        } else {
            entrada.target.classList.remove("visivel")
        }
    })


});

blocos.forEach(function (bloco) {
    observador.observe(bloco);

})

gsap.registerPlugin(ScrollTrigger);


function animarCapa() {
  const linhaDoTempo = gsap.timeline({
    scrollTrigger: {
      trigger: ".capa",
      start: "top top",
      end: "+=2500",
      scrub: 1,
      pin: true
    }
  });

  linhaDoTempo.to(".capa-conteudo, .capa-barra, .capa-seta", {
    opacity: 0,
    scale: 0.6,
    duration: 0.1
  }, 0);

  linhaDoTempo.to(video, { opacity: 1, duration: 0.8 }, 0);

  linhaDoTempo.to(video, {
    currentTime: video.duration,
    duration: 1,
    ease: "none"
  }, 0);
}

if (video.readyState >= 1) {
  animarCapa();
} else {
  video.addEventListener("loadedmetadata", animarCapa);
}

/* ============================================================
   GTA VI — COMPORTAMENTO DA PÁGINA (JavaScript)
   ============================================================ */

// Sempre começar a página no topo (o pin da capa depende disso).
// O ScrollTrigger tem a memória DELE, separada da do navegador — limpa as duas.
ScrollTrigger.clearScrollMemory("manual");
window.scrollTo(0, 0);
