<template>
  <el-dialog :title="t('export.title')" v-model="dialogVisible" width="460px">
    <div class="export-buttons">
      <el-button type="primary" @click="handleExportJSON">{{ t("export.json") }}</el-button>
      <el-button type="success" @click="handleExportHTML">
        {{ memberStore.isMember ? t("export.htmlNoWm") : t("export.htmlWm") }}
      </el-button>
      <el-button type="warning" @click="handleExportPassword">{{ t("export.password") }}</el-button>
    </div>
    <p v-if="!memberStore.isMember" class="export-tip">
      {{ t("export.upgradeTip") }}
    </p>
  </el-dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { ElMessageBox } from 'element-plus';
import { useEditorStore } from '../stores/editor';
import { useMemberStore } from '../stores/member';
import { exportJSON, exportHTML, exportPasswordHTML } from '../utils/export';
import { t } from '../i18n';

const props = defineProps<{ modelValue: boolean }>();
const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void;
  (e: 'open-member'): void;
}>();

const store = useEditorStore();
const memberStore = useMemberStore();

const dialogVisible = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val),
});

function handleExportJSON() {
  exportJSON(store.components);
}

function handleExportHTML() {
  exportHTML(store.components, {
    watermark: memberStore.isMember ? undefined : 'Assetrackly',
  });
}

function handleExportPassword() {
  if (!memberStore.isMember) {
    emit('open-member');
    return;
  }
  ElMessageBox.prompt(t('export.passwordPrompt'), t('export.passwordTitle'), {
    inputType: 'password',
    confirmButtonText: t('export.confirm'),
    cancelButtonText: t('export.cancel'),
  })
    .then(({ value }) => {
      if (value) exportPasswordHTML(store.components, value);
    })
    .catch(() => {});
}
</script>

<style scoped>
.export-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
  padding: 16px 0 8px;
}
.export-tip {
  text-align: center;
  color: #e6a23c;
  font-size: 13px;
  margin: 0 0 8px;
}
</style>
