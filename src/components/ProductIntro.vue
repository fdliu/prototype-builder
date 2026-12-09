<template>
  <div v-if="modelValue" class="intro-overlay">
    <button class="intro-close" :aria-label="t('common.close')" @click="close">×</button>

    <div class="intro-page">
      <!-- Hero -->
      <section class="hero">
        <div class="hero-inner">
          <span class="hero-badge">{{ t("intro.badge") }}</span>
          <h1 class="hero-title">{{ t("intro.heroTitle") }}</h1>
          <p class="hero-sub">{{ t("intro.heroSub") }}</p>
          <div class="hero-cta">
            <button class="btn btn-primary" @click="close">{{ t("intro.startNow") }}</button>
            <button class="btn btn-ghost" @click="scrollTo('pricing')">{{ t("intro.viewPricing") }}</button>
          </div>
          <p class="hero-note">{{ t("intro.heroNote") }}</p>
        </div>
      </section>

      <!-- 核心价值 -->
      <section class="section">
        <h2 class="section-title">{{ t("intro.diffTitle") }}</h2>
        <div class="feature-grid">
          <div class="feature-card">
            <div class="feature-icon">🔒</div>
            <h3>{{ t("intro.diffLocalTitle") }}</h3>
            <p>{{ t("intro.diffLocalDesc") }}</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">⚡</div>
            <h3>{{ t("intro.diffCodeTitle") }}</h3>
            <p>{{ t("intro.diffCodeDesc") }}</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">📦</div>
            <h3>{{ t("intro.diffSelfTitle") }}</h3>
            <p>{{ t("intro.diffSelfDesc") }}</p>
          </div>
        </div>
      </section>

      <!-- 谁在用 -->
      <section class="section section-alt">
        <h2 class="section-title">{{ t("intro.audienceTitle") }}</h2>
        <div class="audience-list">
          <span class="audience-chip">{{ t("intro.audience1") }}</span>
          <span class="audience-chip">{{ t("intro.audience2") }}</span>
          <span class="audience-chip">{{ t("intro.audience3") }}</span>
          <span class="audience-chip">{{ t("intro.audience4") }}</span>
          <span class="audience-chip">{{ t("intro.audience5") }}</span>
        </div>
      </section>

      <!-- 版本与付费 -->
      <section id="pricing" class="section">
        <h2 class="section-title">{{ t("intro.pricingTitle") }}</h2>
        <div class="pricing-grid">
          <div class="price-card">
            <h3>{{ t("member.free.name") }}</h3>
            <div class="price">{{ t("member.free.price") }}</div>
            <ul>
              <li v-for="f in t('member.free.features')" :key="f">{{ f }}</li>
            </ul>
            <button class="btn btn-outline" @click="close">{{ t("member.free.button") }}</button>
          </div>
          <div class="price-card hot">
            <span class="hot-badge">{{ t("member.recommended") }}</span>
            <h3>{{ t("member.pro.name") }}</h3>
            <div class="price">{{ t("member.pro.price") }}<span class="price-unit">{{ t("member.pro.unit") }}</span></div>
            <ul>
              <li v-for="f in t('member.pro.features')" :key="f">{{ f }}</li>
            </ul>
            <button class="btn btn-primary" @click="close">{{ t("member.pro.button") }}</button>
          </div>
          <div class="price-card">
            <h3>{{ t("member.team.name") }}</h3>
            <div class="price">{{ t("member.team.price") }}<span class="price-unit">{{ t("member.team.unit") }}</span></div>
            <ul>
              <li v-for="f in t('member.team.features')" :key="f">{{ f }}</li>
            </ul>
            <button class="btn btn-outline" @click="close">{{ t("member.team.button") }}</button>
          </div>
          <div class="price-card">
            <h3>{{ t("member.private.name") }}</h3>
            <div class="price">{{ t("member.private.price") }}<span class="price-unit">{{ t("member.private.unit") }}</span></div>
            <ul>
              <li v-for="f in t('member.private.features')" :key="f">{{ f }}</li>
            </ul>
            <button class="btn btn-outline" @click="scrollTo('contact')">{{ t("member.private.button") }}</button>
          </div>
        </div>
      </section>

      <!-- 行业模板 -->
      <section class="section section-alt">
        <h2 class="section-title">{{ t("intro.templateTitle") }}</h2>
        <div class="template-tags">
          <span>{{ t("intro.template1") }}</span>
          <span>{{ t("intro.template2") }}</span>
          <span>{{ t("intro.template3") }}</span>
          <span>{{ t("intro.template4") }}</span>
          <span>{{ t("intro.template5") }}</span>
        </div>
      </section>

      <!-- FAQ -->
      <section class="section">
        <h2 class="section-title">{{ t("intro.faqTitle") }}</h2>
        <div class="faq-list">
          <div class="faq-item">
            <h3>{{ t("intro.faq1q") }}</h3>
            <p>{{ t("intro.faq1a") }}</p>
          </div>
          <div class="faq-item">
            <h3>{{ t("intro.faq2q") }}</h3>
            <p>{{ t("intro.faq2a") }}</p>
          </div>
          <div class="faq-item">
            <h3>{{ t("intro.faq3q") }}</h3>
            <p>{{ t("intro.faq3a") }}</p>
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section id="contact" class="cta">
        <h2>{{ t("intro.ctaTitle") }}</h2>
        <button class="btn btn-light" @click="close">{{ t("intro.ctaButton") }}</button>
      </section>

      <footer class="intro-footer">
        {{ t("intro.footer") }} ·
        <a class="legal-link" @click="openLegal('privacy')">{{ t("legal.privacy") }}</a> ·
        <a class="legal-link" @click="openLegal('terms')">{{ t("legal.terms") }}</a>
      </footer>
    </div>

    <LegalDialog v-model="legalVisible" :initial-tab="legalTab" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { t } from '../i18n';
import LegalDialog from './LegalDialog.vue';

defineProps<{ modelValue: boolean }>();
const emit = defineEmits<{ (e: 'update:modelValue', value: boolean): void }>();

const legalVisible = ref(false);
const legalTab = ref<'privacy' | 'terms'>('privacy');

function openLegal(tab: 'privacy' | 'terms') {
  legalTab.value = tab;
  legalVisible.value = true;
}

function close() {
  emit('update:modelValue', false);
}

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}
</script>

<style scoped>
.intro-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: #f5f7fa;
  overflow-y: auto;
  font-family: 'Helvetica Neue', Helvetica, 'PingFang SC', 'Microsoft YaHei', sans-serif;
  color: #1f2937;
}
.intro-close {
  position: fixed;
  top: 16px;
  right: 20px;
  z-index: 10000;
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 50%;
  background: rgba(31, 41, 55, 0.75);
  color: #fff;
  font-size: 24px;
  line-height: 1;
  cursor: pointer;
  transition: background 0.2s;
}
.intro-close:hover {
  background: #111827;
}
.intro-page {
  max-width: 1080px;
  margin: 0 auto;
}

/* Hero */
.hero {
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  color: #fff;
  padding: 64px 24px;
  text-align: center;
}
.hero-inner {
  max-width: 720px;
  margin: 0 auto;
}
.hero-badge {
  display: inline-block;
  padding: 6px 14px;
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 999px;
  font-size: 13px;
}
.hero-title {
  margin: 18px 0 14px;
  font-size: 36px;
  line-height: 1.25;
  font-weight: 700;
}
.hero-sub {
  font-size: 16px;
  line-height: 1.7;
  opacity: 0.92;
  margin: 0 auto;
  max-width: 560px;
}
.hero-cta {
  margin-top: 24px;
  display: flex;
  gap: 14px;
  justify-content: center;
  flex-wrap: wrap;
}
.hero-note {
  margin-top: 18px;
  font-size: 13px;
  opacity: 0.75;
}

/* Buttons */
.btn {
  padding: 12px 24px;
  border-radius: 8px;
  border: none;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.2s;
}
.btn-primary {
  background: #2563eb;
  color: #fff;
}
.btn-primary:hover {
  background: #1d4ed8;
}
.btn-ghost {
  background: rgba(255, 255, 255, 0.16);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.5);
}
.btn-ghost:hover {
  background: rgba(255, 255, 255, 0.26);
}
.btn-outline {
  background: #fff;
  color: #2563eb;
  border: 1px solid #2563eb;
}
.btn-outline:hover {
  background: #eff6ff;
}
.btn-light {
  background: #fff;
  color: #2563eb;
}
.btn-light:hover {
  background: #f0f5ff;
}

/* Sections */
.section {
  padding: 44px 24px;
}
.section-alt {
  background: #fff;
}
.section-title {
  font-size: 24px;
  font-weight: 700;
  text-align: center;
  margin: 0 0 24px;
}

/* Features */
.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}
.feature-card {
  background: #fff;
  border: 1px solid #eef0f3;
  border-radius: 12px;
  padding: 22px;
}
.feature-icon {
  font-size: 28px;
  margin-bottom: 10px;
}
.feature-card h3 {
  font-size: 16px;
  margin: 0 0 8px;
}
.feature-card p {
  font-size: 14px;
  color: #6b7280;
  line-height: 1.6;
  margin: 0;
}

/* Audience */
.audience-list {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
}
.audience-chip {
  padding: 10px 18px;
  background: #f8fafc;
  border: 1px solid #e5e9f0;
  border-radius: 999px;
  font-size: 14px;
}

/* Pricing */
.pricing-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  align-items: stretch;
}
.price-card {
  position: relative;
  background: #fff;
  border: 1px solid #eef0f3;
  border-radius: 12px;
  padding: 22px 18px;
  display: flex;
  flex-direction: column;
}
.price-card.hot {
  border-color: #2563eb;
  box-shadow: 0 8px 24px rgba(37, 99, 235, 0.12);
}
.hot-badge {
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  background: #2563eb;
  color: #fff;
  font-size: 12px;
  padding: 3px 12px;
  border-radius: 999px;
}
.price-card h3 {
  font-size: 16px;
  margin: 0 0 8px;
  text-align: center;
}
.price {
  font-size: 30px;
  font-weight: 700;
  text-align: center;
  margin-bottom: 14px;
}
.price-unit {
  font-size: 14px;
  font-weight: 400;
  color: #6b7280;
}
.price-card ul {
  list-style: none;
  padding: 0;
  margin: 0 0 18px;
  flex: 1;
}
.price-card li {
  font-size: 13px;
  color: #374151;
  padding: 5px 0 5px 20px;
  position: relative;
}
.price-card li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: #16a34a;
}

/* Templates */
.template-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
}
.template-tags span {
  padding: 10px 18px;
  background: #f8fafc;
  border: 1px solid #e5e9f0;
  border-radius: 999px;
  font-size: 14px;
}

/* FAQ */
.faq-list {
  max-width: 720px;
  margin: 0 auto;
}
.faq-item {
  padding: 16px 0;
  border-bottom: 1px solid #eef0f3;
}
.faq-item h3 {
  font-size: 15px;
  margin: 0 0 6px;
}
.faq-item p {
  font-size: 14px;
  color: #6b7280;
  line-height: 1.7;
  margin: 0;
}

/* CTA */
.cta {
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  color: #fff;
  text-align: center;
  padding: 56px 24px;
}
.cta h2 {
  font-size: 24px;
  margin: 0 0 20px;
}
.intro-footer {
  text-align: center;
  padding: 22px;
  color: #9ca3af;
  font-size: 13px;
}
.legal-link {
  color: #9ca3af;
  cursor: pointer;
  text-decoration: underline;
}
.legal-link:hover {
  color: #2563eb;
}
</style>
