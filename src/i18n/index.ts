import { ref } from "vue";
import { zh } from "./zh";
import { en } from "./en";

export type Locale = "en" | "zh";

const LOCALE_KEY = "assetrackly-locale";

function readLocale(): Locale {
  try {
    const v = localStorage.getItem(LOCALE_KEY);
    if (v === "zh" || v === "en") return v;
  } catch {
    /* ignore */
  }
  return "en"; // 海外版默认英文
}

export const locale = ref<Locale>(readLocale());

const dictionaries: Record<Locale, Record<string, any>> = { zh, en };

// 支持返回字符串或字符串数组（用于 features、options 等），并支持 {key} 参数插值
export function t(key: string, params?: Record<string, any>): any {
  const dict = dictionaries[locale.value];
  let cur: any = dict;
  for (const part of key.split(".")) {
    if (cur == null) break;
    cur = cur[part];
  }
  let val: any = cur == null ? key : cur;
  if (typeof val === "string" && params) {
    val = val.replace(/\{(\w+)\}/g, (_: string, k: string) =>
      params[k] != null ? String(params[k]) : `{${k}}`
    );
  }
  return val;
}

export function setLocale(l: Locale) {
  locale.value = l;
  try {
    localStorage.setItem(LOCALE_KEY, l);
  } catch {
    /* ignore */
  }
  document.documentElement.lang = l === "zh" ? "zh-CN" : "en";
  document.title = t("app.title");
}

export function useI18n() {
  return { locale, t, setLocale };
}

// 初始化语言属性与标题
document.documentElement.lang = locale.value === "zh" ? "zh-CN" : "en";
document.title = t("app.title");
