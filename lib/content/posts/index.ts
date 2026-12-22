import { typeset } from '@/lib/typeset'
import type { BlogPost } from '../types'

import oyunuBitirenBot from './oyunu-bitiren-bot'
import yazmayiOlcmek from './yapay-zekaya-yazmayi-olcerek-ogretmek'
import sekSek from './sek-sek-sehirleri-oyuna-cevirmek'
import acilisZili from './acilis-zili-nasil-yapildi'
import acilisZiliYuzde from './acilis-zili-abd-borsalarini-takip'
import spoilerWiki from './spoiler-vermeyen-wiki'
import socketIo from './socket-io-ile-oda-tabanli-multiplayer'
import mimio from './bilmedigim-meslege-arac-yazmak'
import bsp from './bsp-ile-prosedurel-zindan-uretmek'
import siteYazisi from './ahmetakyapi-com-nasil-yapildi'
import typescript from './typescript-ile-daha-iyi-react-bilesenleri'
import tailwind from './tailwindcss-dark-tema-tasarimi'
import firebase from './firebase-realtime-chat-uygulamasi'

/**
 * Yazılar YENİDEN ESKİYE, tarihe göre. Sıra eskiden bu dizinin elle
 * yazılmış sırasıydı ve tarihle tutarsızdı; ana sayfa ile /blog farklı
 * "son yazılar" gösteriyordu. Artık tek kaynak bu sıralama.
 *
 * Başlık ve özet gövdeyle aynı tipografiden geçer (lib/typeset.ts):
 * gövdede "Spoiler’a" tipografik kesmeyle yazılırken başlıkta, kartta,
 * RSS'te ve OG görselinde düz kesmeyle duruyordu. Metin dosyaları
 * değişmez, dönüşüm burada bir kez yapılır.
 */
export const blogPosts: BlogPost[] = [
  oyunuBitirenBot,
  yazmayiOlcmek,
  sekSek,
  acilisZiliYuzde,
  acilisZili,
  spoilerWiki,
  socketIo,
  mimio,
  bsp,
  siteYazisi,
  typescript,
  tailwind,
  firebase,
]
  .map((post) => ({ ...post, title: typeset(post.title), excerpt: typeset(post.excerpt) }))
  .sort((a, b) => b.date.localeCompare(a.date))
