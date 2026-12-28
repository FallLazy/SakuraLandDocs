---
# https://vitepress.dev/reference/default-theme-home-page
layout: home

hero:
  name: 'SakuraLand'
  text: '"Уже снег на дворе, не так ли?"'
  tagline: — "Всё начиналось с "Ничего" " 
  actions:
    - theme: brand
      text: Правила
      link: /Rules/general
    - theme: alt
      text: Модификации
      link: /Mods/i
    - theme: alt
      text: Фишки проекта
      link: /Features/i

features:
  - title: Приятные правила
    details: "\"Соблюдение которых всегда приветствуется\""
  - title: Отзывчивая администрация
    details: "\"Поможем со многим, если не со всем\""
  - title: Ваш голос будет услышан
    details: "\"Вы всегда можете предложить добавить что-то новое на проект\""
---

<script setup>
import { VPTeamMembers } from 'vitepress/theme'

const members = [
  {
    avatar: 'https://github.com/FallLazy.png',
    name: 'FallLazy',
    title: 'Создатель проекта, основной владелец, основной разработчик',
    links: [
      { icon: 'github', link: 'https://github.com/FallLazy' }
    ]
  },
  {
    avatar: '/black_pixel.jpg',
    name: '—',
    title: 'Второй владелец проекта'
  },
  {
    avatar: '/klliko.jpg',
    name: 'Klliko',
    title: 'Главный администратор (оператор) проекта'
  },
  {
    avatar: '/elik.jpg',
    name: 'Елик',
    title: 'Администратор проекта'
  },
  {
    avatar: '/maslo.jpg',
    name: 'Масло',
    title: 'Модератор проекта'
  },
  {
    avatar: '/teo.jpg',
    name: 'Тео',
    title: 'Художник проекта'
  }
]
</script>

 


<VPTeamMembers :members/>


