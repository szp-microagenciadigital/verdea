import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const homes = all('article')
const menu = $('.menu')
$('#nav').before(menu)

function toggleMenu(open) {
  $('header').classList.toggle('open', open)
  menu.setAttribute('aria-expanded', String(open))
  menu.textContent = open ? 'Fechar' : 'Menu'
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('header').classList.contains('open')) {
    toggleMenu(false)
    menu.focus()
  }
})
$('header').onfocusout = event => {
  if (!$('header').contains(event.relatedTarget)) toggleMenu(false)
}

const motion = matchMedia('(prefers-reduced-motion: no-preference)')
const scene = $('.scene')
const photos = [scene, ...all('.photo img')].map(img => ({src:img.src, alt:img.alt}))
let index = 0
all('.controls button').forEach((button, i) => {
  button.onclick = () => {
    index = (index + (i ? 1 : -1) + photos.length) % photos.length
    Object.assign(scene, photos[index])
    $('#counter').textContent = '0' + (index + 1)
    if (motion.matches) gsap.fromTo(scene,{opacity:.55},{opacity:1,duration:.65,overwrite:true})
  }
})

const filters = all('.filters button')
filters.forEach((button,i) => {
  button.onclick = () => {
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)))
    homes.forEach(home => {
      home.hidden = i > 0 && Number(home.dataset.suites) !== i + 2
    })
    $('[role=status]').textContent = i ? '1 imóvel' : '3 imóveis'
    ScrollTrigger.refresh()
  }
})

const dialog = $('dialog')
const content = $('#content')
$('.close').onclick = () => dialog.close()
function element(tag, text) {
  const node = document.createElement(tag)
  node.textContent = text
  return node
}
function panel(title, description) {
  const body = element('div','')
  body.className = 'info'
  const heading = element('h2',title)
  heading.id = 'heading'
  body.append(heading, element('p',description))
  content.replaceChildren(body)
  return body
}
function choice(body,label,action) {
  const button = element('button',label)
  button.className = 'choice'
  button.onclick = action
  body.append(button)
}
function simulate(name) {
  panel('Simulação concluída','Você escolheu a ' + name + '. Em um atendimento real, o próximo passo seria combinar uma visita. Nenhuma mensagem foi enviada ou visita agendada.')
  $('.close').focus()
}
homes.forEach(home => {
  home.querySelector('button').onclick = () => {
    const name = home.querySelector('.title').textContent
    const body = panel(name, home.querySelector('p').textContent)
    const image = home.querySelector('img').cloneNode()
    image.sizes = '(max-width: 630px) 94vw, 590px'
    image.loading = 'eager'
    content.prepend(image)
    body.append(element('p',home.querySelector('.spec').textContent + ' · ' + home.querySelector('.price').textContent),
      element('p','Imóvel fictício. Características ilustrativas.'))
    choice(body,'Simular contato',()=>simulate(name))
    dialog.showModal()
  }
})
$('#contato button').onclick = () => {
  const body = panel('Simular contato','Sobre qual residência você gostaria de conversar? Escolha para concluir a simulação.')
  all('.title').forEach(({textContent:name})=>choice(body,name,()=>simulate(name)))
  dialog.showModal()
}

gsap.registerPlugin(ScrollTrigger)
gsap.matchMedia().add(motion.media, () => {
  gsap.from(scene,{scale:1.055,duration:1.8,ease:'power2.out'})
  gsap.from('.intro > *',{opacity:0,y:18,duration:.75,stagger:.1,ease:'power2.out'})
  for (const item of all('.reveal,.grid')) {
    gsap.from(item,{y:22,opacity:0,duration:.65,scrollTrigger:{trigger:item,start:'top 97%',once:true}})
  }
})
document.fonts.ready.then(()=>ScrollTrigger.refresh())
