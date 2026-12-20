<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import CaseNavigation from '../components/ui/CaseNavigation.vue';
import ContactFooter from '../components/ui/ContactFooter.vue';
import { getLanguageIso } from '../utils/api';
import { applyCharleroiLanguage, initializeCharleroi } from './charleroi-demo';

const props = defineProps<{ currentIndex: number; previewLanguage?: string }>();

const casePage = ref<HTMLElement>();
const locale = (props.previewLanguage || getLanguageIso()) === 'ru' ? 'ru' : 'en';
let cleanup: (() => void) | undefined;

onMounted(() => {
  if (!casePage.value) return;
  applyCharleroiLanguage(casePage.value, locale);
  cleanup = initializeCharleroi(casePage.value, locale);
});

onUnmounted(() => cleanup?.());
</script>

<template>
<main class="charleroi-page case-layout">
  <div ref="casePage" class="charleroi-case frame case-column" :lang="locale">
    <div class="wordmark">
      <h1 lang="ru"><img src="/assets/charleroi/wordmark.svg" alt="Шарлеруа" width="770" height="277"></h1>
      <p class="display face-regular" lang="en">Charleroi</p>
    </div>
    <p class="copy intro">Charleroi — узкий акцидентный гротеск с плотным, динамичным рисунком. Его характер строится на высоких пропорциях, широких штрихах и формах, в которых прямые углы соседствуют с мягкими скруглениями. Особенно хорошо эти детали видны в крупном наборе, когда слово занимает всю ширину афиши, а номер — почти всю спину джерси.</p>
    <figure class="specimen-jersey">
      <img src="/assets/charleroi/specimen-jersey.png" width="1024" height="683" alt="Футболист на стадионе в чёрном джерси с надписью Charleroi и номером 11" fetchpriority="high">
    </figure>
    <p class="copy">В основе Charleroi лежит идея движения. Уже в прямом начертании узкие буквы задают быстрый ритм, а наклон меняет направление всего набора. Общие пропорции и характер штрихов связывают латиницу и кириллицу. Этот же рисунок продолжается в цифрах, которые могут стать главным элементом композиции.</p>
    <div class="gallery">
      <figure><img src="/assets/charleroi/specimen-poster.png" width="979" height="1240" alt="Красная афиша Yousuke Yukimatsu с вертикальным набором Charleroi" loading="lazy"></figure>
      <figure><img src="/assets/charleroi/specimen-languages.png" width="979" height="1241" alt="Образцы набора на разных языках над фасадом ратуши" loading="lazy"></figure>
    </div>
    <p class="copy">В семействе три статических начертания — Regular, Slanted и Backslanted. В вариативной версии толщину можно менять от 350 до 600, а наклон — до десяти градусов в каждую сторону. В версии 1.009 обновлены формы Ж/ж, К/к и латинских K/k, кернинг и вертикальные метрики. Набор символов вырос почти вдвое благодаря расширенной поддержке латиницы, кириллицы и европейских диакритических знаков.</p>
    <section class="demo" id="tester" aria-labelledby="tester-title">
      <h2 class="sr-only" id="tester-title">Интерактивное демо шрифта</h2>
      <div class="demo-bar">
        <div data-slot="tabs-list" class="tabs demo-tabs" role="tablist" aria-label="Режим демо">
          <button type="button" class="tab" id="demo-type-tab" role="tab" aria-selected="true" aria-controls="demo-type">Тестер</button>
          <button type="button" class="tab" id="demo-glyph-tab" role="tab" aria-selected="false" aria-controls="demo-glyph" tabindex="-1">Символы</button>
        </div>
      </div>
      <div class="tester-box" id="demo-type" role="tabpanel" aria-labelledby="demo-type-tab">
        <div class="tester-bar">
          <label class="select-picker">
            <select data-slot="native-select" class="select" id="tester-style" aria-label="Начертание">
              <option value="variable">Variable</option>
              <option value="regular">Regular</option>
              <option value="slanted">Slanted</option>
              <option value="backslanted">Backslanted</option>
            </select>
          </label>
          <label class="select-picker">
            <select data-slot="native-select" class="select" id="preset" aria-label="Текст образца">
              <option value="headline">Заголовок</option><option value="jersey">Номер</option><option value="serbian">Сербская кириллица</option><option value="latin">Латиница</option><option value="diacritics">Диакритика</option><option value="" disabled>Свой текст</option>
            </select>
          </label>
        </div>
        <div class="specimen">
          <div class="test-canvas" id="canvas" data-mode="ink">
            <textarea class="display specimen-text" id="sample" spellcheck="false" aria-label="Введите свой текст" maxlength="550" rows="2">ДВИЖЕНИЕ&#10;БЕЗ ПАУЗ</textarea>
          </div>
          <div class="sliders">
            <label class="control"><span><span id="size-label">Размер</span> <output id="size-value" for="size">112 px</output></span><input id="size" type="range" min="24" max="200" value="112" aria-label="Размер"></label>
            <label class="control"><span><span id="weight-label">Толщина</span> <output id="weight-value" for="weight">400</output></span><input id="weight" type="range" min="350" max="600" value="400" aria-label="Толщина"></label>
            <label class="control"><span><span id="slant-label">Наклон</span> <output id="slant-value" for="slant">+8°</output></span><input id="slant" type="range" min="-10" max="10" value="8" aria-label="Наклон вправо или влево"></label>
            <div class="tester-actions">
              <button type="button" data-slot="button" class="button button-outline icon-button" id="invert" aria-pressed="true" aria-label="Тёмный фон" title="Сменить фон">◐</button>
              <button type="button" data-slot="button" class="button button-outline" id="reset">Сбросить</button>
            </div>
          </div>
        </div>
      </div>
      <div id="demo-glyph" role="tabpanel" aria-labelledby="demo-glyph-tab" hidden>
        <p class="glyph-intro">Расширенная латиница и кириллица, цифры, диакритические и другие знаки. В кириллицу входят сербские, украинские и белорусские буквы.</p>
        <div class="glyph-browser card">
          <div class="glyph-toolbar">
            <div data-slot="tabs-list" class="tabs glyph-tabs" role="tablist" aria-label="Группа символов">
              <button type="button" data-slot="tabs-trigger" class="tab" id="tab-latin" role="tab" aria-selected="true" aria-controls="glyph-list" data-group="latin">Латиница</button>
              <button type="button" data-slot="tabs-trigger" class="tab" id="tab-cyrillic" role="tab" aria-selected="false" aria-controls="glyph-list" tabindex="-1" data-group="cyrillic">Кириллица</button>
              <button type="button" data-slot="tabs-trigger" class="tab" id="tab-digits" role="tab" aria-selected="false" aria-controls="glyph-list" tabindex="-1" data-group="digits">Цифры</button>
              <button type="button" data-slot="tabs-trigger" class="tab" id="tab-symbols" role="tab" aria-selected="false" aria-controls="glyph-list" tabindex="-1" data-group="symbols">Знаки</button>
            </div>
            <input id="glyph-search" class="input search" type="search" placeholder="Например, Щ или U+0429" aria-label="Найти символ по знаку или коду">
          </div>
          <div class="glyph-body">
            <div class="glyph-grid" id="glyph-list" role="tabpanel" aria-labelledby="tab-latin"></div>
            <div class="glyph-detail" aria-live="polite">
              <div id="selected-glyph" class="display face-regular">A</div><code id="selected-code">U+0041</code>
              <button data-slot="button" class="button button-outline" id="insert-glyph" type="button">Добавить в тестер</button>
            </div>
          </div>
        </div>
      </div>
    </section>
    <p class="copy">Charleroi хорошо работает там, где типографика сама держит композицию: в ярких заголовках, на футбольной форме, в логотипах и графике для событий. Короткая надпись собирается в плотную форму, а узкие пропорции дают длинному заголовку больше места в строке.</p>
    <section class="pricing" id="prices" aria-labelledby="prices-title">
      <h2 id="prices-title">Приобрести шрифт Charleroi</h2>
      <p class="purchase-description">
        {{ locale === 'ru'
          ? 'Charleroi — цифровой шрифт с латиницей и кириллицей. Покупка даёт неисключительную коммерческую лицензию на выбранные начертания и доступ к файлам OTF, WOFF и WOFF2.'
          : 'Charleroi is a digital typeface with Latin and Cyrillic support. Your purchase includes a non-exclusive commercial license for the selected styles and access to OTF, WOFF and WOFF2 files.' }}
      </p>
      <div class="offers">
        <article class="offer offer-single" aria-label="Одно начертание">
          <div class="price display face-slanted">1999 ₽</div>
          <p>
            {{ locale === 'ru' ? 'Одно статическое начертание:' : 'One static style of your choice:' }}
            <button type="button" data-offer-style="regular" aria-pressed="true">Regular</button>,
            <button type="button" data-offer-style="slanted" aria-pressed="false">Slanted</button>
            {{ locale === 'ru' ? 'или' : 'or' }}
            <button type="button" data-offer-style="backslanted" aria-pressed="false">Backslanted</button><template v-if="locale === 'ru'"> (на&nbsp;выбор)</template>
          </p>
          <button class="button button-outline buy" data-slot="button" data-buy="single" type="button" disabled>Купить Regular</button>
        </article>
        <article class="offer offer-variable" aria-label="Variable">
          <div class="price display face-slanted">2999 ₽</div>
          <p>Charleroi Variable — вариативное начертание с&nbsp;осями толщины и&nbsp;наклона</p>
          <button class="button button-outline buy" data-slot="button" data-buy="variable" type="button" disabled>Купить Variable</button>
        </article>
        <article class="offer offer-static" aria-label="Статический набор">
          <div class="price display face-slanted">
            <span class="price-amount">3999 ₽</span>
            <span class="discount" aria-label="Скидка 33 процента"><span>-33%</span></span>
          </div>
          <p>Полный набор шрифта Charleroi из трёх начертаний: Regular, Slanted, Backslanted</p>
          <button class="button button-outline buy" data-slot="button" data-buy="static" type="button" disabled>Купить полный набор</button>
        </article>
      </div>
      <footer class="price-foot">
        <small id="checkout-note">Покупка пока недоступна.</small>
        <div>
          <a class="pill" href="/assets/charleroi/Charleroi-Commercial-License.pdf" download="Charleroi-Commercial-License.pdf">Лицензия</a>
          <a class="pill" href="/assets/charleroi/Charleroi-Trial.zip" download="Charleroi-1.009-Trial.zip">Скачать триал</a>
        </div>
      </footer>
      <section class="purchase-legal" aria-labelledby="seller-title">
        <h3 id="seller-title">{{ locale === 'ru' ? 'Реквизиты продавца' : 'Seller details' }}</h3>
        <p lang="ru">ИП Разуваев Алексей Сергеевич</p>
        <dl lang="ru">
          <div><dt>ИНН</dt><dd>772457917347</dd></div>
          <div><dt>ОГРНИП</dt><dd>324774600505638</dd></div>
          <div><dt>Адрес для обращений</dt><dd>115583, Россия, г. Москва, ул. Воронежская, д. 8 к. 1, кв. 57</dd></div>
          <div><dt>Электронная почта</dt><dd><a href="mailto:alexey@razuvaev.me">alexey@razuvaev.me</a></dd></div>
        </dl>
        <nav class="purchase-documents" :aria-label="locale === 'ru' ? 'Документы для покупки' : 'Purchase documents'">
          <a href="/assets/charleroi/offer.html">{{ locale === 'ru' ? 'Публичная оферта' : 'Public offer (Russian)' }}</a>
          <a href="/assets/charleroi/privacy.html">{{ locale === 'ru' ? 'Политика обработки персональных данных' : 'Privacy policy (Russian)' }}</a>
        </nav>
      </section>
    </section>
  </div>
  <CaseNavigation v-if="!previewLanguage" :current-index="currentIndex" />
  <ContactFooter v-if="!previewLanguage" />
</main>
</template>

<style>
@import './charleroi-case.css';
</style>
