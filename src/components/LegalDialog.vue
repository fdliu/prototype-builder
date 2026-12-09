<template>
  <el-dialog
    :title="t('legal.title')"
    v-model="dialogVisible"
    width="640px"
    :append-to-body="true"
    class="legal-dialog"
  >
    <el-tabs v-model="activeTab">
      <el-tab-pane :label="t('legal.privacy')" name="privacy">
        <div class="legal-body">
          <p v-for="(para, i) in t('legal.privacyContent')" :key="i">{{ para }}</p>
        </div>
      </el-tab-pane>
      <el-tab-pane :label="t('legal.terms')" name="terms">
        <div class="legal-body">
          <p v-for="(para, i) in t('legal.termsContent')" :key="i">{{ para }}</p>
        </div>
      </el-tab-pane>
    </el-tabs>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { t } from '../i18n';

const props = defineProps<{ modelValue: boolean; initialTab?: 'privacy' | 'terms' }>();
const emit = defineEmits<{ (e: 'update:modelValue', value: boolean): void }>();

const activeTab = ref<'privacy' | 'terms'>(props.initialTab || 'privacy');

watch(
  () => props.initialTab,
  (val) => {
    if (val) activeTab.value = val;
  }
);

const dialogVisible = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val),
});
</script>

<style scoped>
.legal-dialog :deep(.el-dialog__body) {
  padding-top: 0;
}
.legal-body {
  max-height: 55vh;
  overflow-y: auto;
  line-height: 1.8;
  color: #374151;
  font-size: 14px;
}
.legal-body p {
  margin: 0 0 14px;
}
</style>
