<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, watchEffect } from 'vue'
import { useI18n } from 'vue-i18n'
import { projects, jobs, studies, schools, skills, github, email, sections, type Lang } from './content'
import Icon from './Icon.vue'
import Switcher from './Switcher.vue'

const { t,locale } = useI18n()
const menu = ref(false)
const active = ref('')
const modal = ref<HTMLDialogElement>()
const selected = ref(projects[0])
const offline = import.meta.env.SSR ? undefined : (window as Window & { offlineAssets?: Record<string,string> }).offlineAssets
const asset = (name:string) => offline?.[name] ?? '/'+name
function language(): Lang {
  const code = location.pathname.split('/')[1]
  if (code==='zh' || code==='en') return code
  try {
    const saved = localStorage.getItem('zephyr-lang')
    if (saved==='zh'||saved==='en') return saved
  } catch {}
  return navigator.language.startsWith('zh') ? 'zh' : 'en'
}
if (!import.meta.env.SSR) locale.value=language()
if (!import.meta.env.SSR) watchEffect(()=>{
  document.documentElement.lang=locale.value==='zh'?'zh-CN':'en'
  document.title='Kaiheng Li · Zephyr — '+t('role')
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('bio')+' '+t('intro'))
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', 'https://fufufuwu.github.io/'+locale.value+'/')
})
function track() {
  active.value = sections.filter(id=>(document.getElementById(id)?.getBoundingClientRect().top??Infinity)<=115).pop() || ''
  if (window.innerHeight+scrollY>=document.documentElement.scrollHeight-2) active.value='about'
}
async function switchTo(code:Lang, manual=true) {
  if (manual) {
    try {localStorage.setItem('zephyr-lang',code)} catch {}
    if (!offline && location.pathname!=='/'+code+'/') history.pushState(null,'','/'+code+'/'+location.search+location.hash)
  }
  const anchor = [...document.querySelectorAll<HTMLElement>('main section, .card, .entry, .school')]
    .filter(node=>node.getBoundingClientRect().top<=100).pop()
  const y = anchor?.getBoundingClientRect().top
  locale.value=code
  await nextTick()
  if (anchor && y!==undefined) window.scrollBy({top:anchor.getBoundingClientRect().top-y,behavior:'instant'})
  track()
}
function restore(){switchTo(language(),false)}
function show(project: typeof projects[number]) {
  selected.value=project
  nextTick(()=>{
    modal.value?.showModal()
    modal.value?.scrollTo(0,0)
  })
}
onMounted(()=>{
  window.addEventListener('scroll',track,{passive:true})
  window.addEventListener('popstate',restore)
  document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})
  track()
})
onUnmounted(()=>{
  window.removeEventListener('scroll',track)
  window.removeEventListener('popstate',restore)
})
</script>

<template>
  <header @keydown.esc="menu=false">
    <div class="wrap bar">
      <a class="brand" href="#top" @click="menu=false"><img :src="asset('mark.svg')" alt="" width="32" height="32">Zephyr</a>
      <nav :class="{visible:menu}" id="nav" :aria-label="t('menu')">
        <a v-for="id in sections" :href="'#'+id" :key="id" :aria-current="active===id?'location':undefined" @click="menu=false">{{t(id)}}</a>
      </nav>
      <Switcher @change="switchTo"/>
      <noscript><a href="/zh/">中文</a> · <a href="/en/">EN</a></noscript>
      <button class="toggle" aria-controls="nav" :aria-label="t('menu')" :aria-expanded="menu" @click="menu=!menu"><Icon :name="menu?'close':'menu'"/></button>
    </div>
  </header>
  <main class="wrap" @click="menu=false">
    <section class="hero" id="top">
      <div>
        <h1>Kaiheng Li</h1>
        <p class="role">{{t('role')}}</p>
        <div class="bio"><p>{{t('bio')}}</p><p>{{t('intro')}}</p></div>
        <p class="place"><Icon name="pin"/>{{t('city')}}</p>
        <div class="actions">
          <a class="primary" :href="'mailto:'+email"><Icon name="mail"/>{{t('mail')}}</a>
          <a :href="github" target="_blank" rel="noopener">GitHub<Icon name="go"/></a>
          <a :href="asset('Kaiheng-Li-'+locale+'.pdf')" :download="'Kaiheng-Li-'+locale+'.pdf'" :title="t('download')+' · '+locale.toUpperCase()+' PDF'">{{t('download')}}<Icon name="down"/></a>
        </div>
        <div class="print-only"><a :href="'mailto:'+email">{{email}}</a> · <a :href="github">github.com/FUFUFUwU</a> · {{t('city')}}</div>
      </div>
      <img class="hero-art" :src="asset('zephyr.svg')" width="520" height="412" alt="">
    </section>
    <section id="projects">
      <h2>{{t('projects')}}</h2>
      <div class="grid">
        <article v-for="p in projects" :key="p.id" class="card">
          <img class="art" :src="asset(p.id+'.svg')" width="640" height="330" alt="">
          <div class="copy">
            <h3><button class="reveal" aria-haspopup="dialog" @click="show(p)">{{t(p.id+'.title')}}<span class="circle"><Icon name="plus"/></span></button></h3>
            <div class="meta">{{t(p.id+'.role')}} <span>{{p.date}}</span></div>
            <p>{{t(p.id+'.summary')}}</p>
            <div class="stack">{{p.stack}}</div>
          </div>
        </article>
      </div>
    </section>
    <section id="experience">
      <h2>{{t('experience')}}</h2>
      <div v-for="job in jobs" :key="job.id" class="entry">
        <div class="date">{{job.date}}</div>
        <div>
          <h3>{{t(job.id+'.title')}}</h3>
          <div class="meta">{{job.company}} · {{t('location')}}</div>
          <p>{{t(job.id+'.summary')}}</p>
          <details><summary>{{t('more')}} <Icon name="plus"/></summary><p>{{t(job.id+'.detail')}}</p></details>
        </div>
      </div>
    </section>
    <section id="research">
      <h2>{{t('research')}}</h2>
      <details v-for="s in studies" class="entry publication" :key="s.id">
        <summary><span class="date">{{s.date}}</span><span><strong>{{t(s.id+'.short')}}</strong><span class="meta">{{t(s.id+'.credit')}}</span></span><span class="circle"><Icon name="plus"/></span></summary>
        <div class="abstract"><p lang="en"><em>{{s.title}}</em></p><p>{{t(s.id+'.detail')}}</p></div>
      </details>
    </section>
    <section id="about">
      <h2>{{t('about')}}</h2>
      <div class="about">
        <div>
          <h3>{{t('education')}}</h3>
          <article v-for="s in schools" :key="s.id" class="school">
            <div class="date">{{s.date}}</div>
            <strong>{{t(s.id+'.name')}}</strong>
            <p>{{t(s.id+'.degree')}}</p>
            <p v-if="s.id==='bachelor'">GPA 3.96/5.00 · Top 10% (4/40)</p>
            <details><summary>{{t('more')}} <Icon name="plus"/></summary><p>{{t(s.id+'.detail')}}</p></details>
          </article>
        </div>
        <div>
          <h3>{{t('skills')}}</h3>
          <dl>
            <template v-for="skill in skills" :key="skill.id"><dt>{{t(skill.id)}}</dt><dd>{{skill.items}}</dd></template>
            <dt>{{t('languages')}}</dt><dd>{{t('fluency')}}</dd>
          </dl>
          <details><summary>{{t('extras')}} <Icon name="plus"/></summary><p>{{t('ops')}}</p></details>
        </div>
      </div>
    </section>
  </main>
  <footer><div class="wrap"><span>© 2026 Kaiheng Li · Zephyr</span><a :href="'mailto:'+email">{{t('mail')}}</a><a :href="github">GitHub <Icon name="go"/></a><a href="#top">{{t('top')}} <Icon name="up"/></a></div></footer>
  <dialog ref="modal" aria-labelledby="project-title" @click.self="modal?.close()">
    <div class="panel">
      <div class="controls"><Switcher @change="switchTo"/><button autofocus :aria-label="t('close')" class="close" @click="modal?.close()"><Icon name="close"/></button></div>
      <div class="story">
        <img class="art" :src="asset(selected.id+'.svg')" alt="">
        <h2 id="project-title">{{t(selected.id+'.title')}}</h2>
        <div class="meta">{{t(selected.id+'.role')}} · {{selected.date}}</div>
        <h3>{{t(selected.id+'.subtitle')}}</h3>
        <p>{{t(selected.id+'.details')}}</p><p>{{t(selected.id+'.build')}}</p>
        <h3>{{t('outcome')}}</h3><p>{{t(selected.id+'.result')}}</p>
        <a v-if="selected.url" :href="selected.url" target="_blank" rel="noopener">{{t('source')}} <Icon name="go"/></a>
      </div>
    </div>
  </dialog>
</template>
