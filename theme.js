// Thème du site, appliqué avant l'affichage pour éviter un flash : choix mémorisé du visiteur,
// sinon préférence du système (gérée en CSS). De même pour la pause des animations.
// La classe « js » replie la navigation sur petit écran ; le bouton qui l'ouvre est géré ici même, pour que la
// navigation ne soit jamais repliée sans moyen de l'ouvrir.
// Devise des prix (html[data-currency]) : choix mémorisé, sinon fuseau horaire du navigateur. En euros pour
// l'Europe et l'Afrique, et quand le fuseau est inconnu ; en dollars ailleurs. Aucune requête, rien n'est envoyé.
// Fichier séparé et non différé : la politique de sécurité interdit les scripts en ligne.
;(function () {
  var root = document.documentElement
  root.classList.add('js')
  document.addEventListener('click', function (event) {
    var button = event.target.closest && event.target.closest('[data-menu-toggle]')
    if (button) button.setAttribute('aria-expanded', String(button.getAttribute('aria-expanded') !== 'true'))
  })

  // Europe et Afrique dont le fuseau ne commence ni par Europe/ ni par Africa/, et outre-mer français en euros.
  var euroZones =
    ' Arctic/Longyearbyen Asia/Famagusta Asia/Nicosia Atlantic/Azores Atlantic/Canary Atlantic/Cape_Verde Atlantic/Faeroe' +
    ' Atlantic/Faroe Atlantic/Jan_Mayen Atlantic/Madeira Atlantic/Reykjavik Atlantic/St_Helena Indian/Antananarivo' +
    ' Indian/Comoro Indian/Mahe Indian/Mauritius Indian/Mayotte Indian/Reunion America/Cayenne America/Guadeloupe' +
    ' America/Marigot America/Martinique America/Miquelon America/St_Barthelemy '
  var currency = 'eur'
  try {
    var zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''
    // UTC et Etc/… (navigateurs qui masquent le fuseau) ne disent rien du lieu : euros.
    if (/^(America|Antarctica|Asia|Atlantic|Australia|Indian|Pacific)\//.test(zone) && euroZones.indexOf(' ' + zone + ' ') < 0) currency = 'usd'
  } catch (error) {
    // Fuseau illisible : euros.
  }
  try {
    var chosen = localStorage.getItem('wosool-site-currency')
    if (chosen === 'eur' || chosen === 'usd') currency = chosen
  } catch (error) {
    // Stockage indisponible : la devise vient du fuseau horaire.
  }
  root.setAttribute('data-currency', currency)

  try {
    var theme = localStorage.getItem('wosool-site-theme')
    if (theme === 'light' || theme === 'dark') root.setAttribute('data-theme', theme)
    if (localStorage.getItem('wosool-site-motion') === 'off') root.setAttribute('data-motion', 'off')
  } catch (error) {
    // Stockage indisponible (navigation privée stricte) : le site suit le système.
  }
})()
