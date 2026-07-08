/* RECODE — avant/après par angle, partagé entre masterclass.html et reservation.html.
   L'angle est lu dans l'URL (?src=optimisation | hormonal | alimentation).
   Pour modifier un témoignage : c'est ici, à un seul endroit. */

const RECODE_TESTI = {
  optimisation: [
    { name: "L****, 33 ans", img: "https://d1yei2z3i6k35z.cloudfront.net/3587297/69491e37d4381_30.png",
      text: `3 ans de muscu, du CrossFit, de la pole dance… et aucune direction. Elle mangeait sain, elle s'entraînait dur, mais sans structure ni clarté : beaucoup d'efforts, aucune idée d'où aller. On a posé un cap et tout réaligné — training, diète, récup — vers ce qu'elle voulait vraiment : définition, fessiers. Aujourd'hui : un corps plus dessiné, des fessiers qui répondent — parce qu'enfin tout tirait dans la même direction.` },
    { name: "Axelle, 29 ans", img: "https://d1yei2z3i6k35z.cloudfront.net/3587297/69491e976f633_65.png",
      text: `6 entraînements par semaine sur un programme qui ne lui convenait pas. Plus de 2 ans de muscu, sportive, des programmes déjà suivis sérieusement — mais des exercices qui n'étaient pas faits pour elle et un volume mal réparti. Côté assiette, des bases solides mais imprécises. On a refait sa programmation pour son corps à elle et affiné sa diète. Aujourd'hui : des résultats à la hauteur de son investissement.` },
    { name: "Margot, 32 ans", img: "https://d1yei2z3i6k35z.cloudfront.net/3587297/6a3c2fb71ebcd7.20260553_2.png",
      text: `5 à 6 séances par semaine, et toujours pas les fessiers qu'elle voulait. Course, tennis de table, muscu : énormément de sport, mais rien d'optimisé et de l'énergie dispersée partout. On a recentré et structuré son entraînement et sa diète autour de son vrai objectif. Aujourd'hui : des fessiers qui ont enfin pris — pas plus, mieux.` }
  ],
  hormonal: [
    { name: "Jessica, 30 ans", img: "https://d1yei2z3i6k35z.cloudfront.net/3587297/69491c07b35a6_35mois-Post-partum.png",
      text: `Ancienne obèse, côlon irritable, aménorrhée. Ultra-sportive, ultra-disciplinée, et un corps qui refusait d'avancer : digestion en vrac, règles à l'arrêt, toujours pas le physique athlétique qu'elle cherchait. Pour la première fois, son entraînement, sa diète, sa digestion et son cycle ont été pris en compte ensemble, vraiment. Aujourd'hui, son corps répond enfin — et le chemin continue.` },
    { name: "Manon, 25 ans", img: "https://d1yei2z3i6k35z.cloudfront.net/3587297/6949204e9044c_35mois-Post-partum3.png",
      text: `En surpoids, hypothyroïdie. Sportive, elle s'entraînait sans jamais réussir à perdre du poids — une thyroïde au ralenti qui bloquait tout. Cette fois, son entraînement, sa diète et sa thyroïde ont été pris en compte ensemble, vraiment. Aujourd'hui : un physique athlétique, des abdos visibles et une thyroïde stabilisée.` },
    { name: "L****, 33 ans", img: "https://d1yei2z3i6k35z.cloudfront.net/3587297/69491e37d4381_30.png",
      text: `SOPK, 3 ans de muscu, du CrossFit, de la pole dance… et aucune direction. Elle mangeait sain, elle s'entraînait dur, mais sans structure ni clarté, avec un SOPK qui brouillait ses résultats : beaucoup d'efforts, aucune idée d'où aller. On a posé un cap et tout réaligné — training, diète, récup — en intégrant son SOPK, vers ce qu'elle voulait vraiment : définition, fessiers. Aujourd'hui : un corps plus dessiné, des fessiers qui répondent.` }
  ],
  alimentation: [
    { name: "Manon, 25 ans", img: "https://d1yei2z3i6k35z.cloudfront.net/3587297/6949204e9044c_35mois-Post-partum3.png",
      text: `En surpoids, avec une hyperphagie qui lui échappait. Sportive, elle s'entraînait sans jamais réussir à perdre du poids — parce que sa relation à la nourriture reprenait toujours le dessus. Cette fois, on a travaillé son entraînement, sa diète et surtout son rapport à l'alimentation, ensemble. Aujourd'hui : un physique athlétique, des abdos visibles et une relation à la nourriture enfin apaisée.` },
    { name: "Anna-Lou, 23 ans", img: "https://d1yei2z3i6k35z.cloudfront.net/3587297/69491c74249d2_35mois-Post-partum1.png",
      text: `Un rapport très, très difficile avec la nourriture, et beaucoup de mal à prendre de la masse musculaire. Pendant longtemps, sa relation à l'alimentation a empêché son corps de construire : le muscle ne venait pas, quoi qu'elle fasse. On a d'abord réparé son rapport à la nourriture, puis structuré son training et sa diète pour enfin bâtir. Aujourd'hui : de la masse musculaire, et une alimentation vécue sereinement.` },
    { name: "Mathilde, 23 ans", img: "assets/images/mathilde.jpg",
      text: `Beaucoup d'alimentation émotionnelle. Des aliments « interdits », d'autres « autorisés », le tout ou rien, la culpabilité après chaque écart — et des croyances qui décidaient à sa place (son médecin lui avait même dit d'arrêter les Kinder…). Le problème n'était pas sa volonté, mais le manque d'éducation alimentaire. On a remis de la nuance, de la structure et du sens dans son assiette. Aujourd'hui : une relation à la nourriture apaisée, sans interdits ni culpabilité — et un corps qui suit.` }
  ]
};

function recodeGetSource(){
  const s = (new URLSearchParams(location.search).get('src') || '').toLowerCase();
  return RECODE_TESTI[s] ? s : 'optimisation';
}

function recodeRenderTestimonials(){
  const src = recodeGetSource();
  const host = document.getElementById('testi-list');
  if (host) {
    host.innerHTML = RECODE_TESTI[src].map(function(t){
      return '<div class="tcard">'
        + '<img src="' + t.img + '" alt="Avant / après — cliente RECODE" loading="lazy" />'
        + '<div class="tbody"><h4>' + t.name + '</h4><p>' + t.text + '</p></div>'
        + '</div>';
    }).join('');
  }
  return src;
}
