<template>
    <div class="locale-selector" ref="selectorRef">
        <Globe :size="18" />
        <div class="locale-current">
            {{ $i18n.locale.toUpperCase() }}
            <ChevronDown :size="12" />
        </div>
        <div class="locale-dropdown">
            <div v-for="loc in locales" :key="loc.code">
                <NuxtLink
                    v-if="$switchLocalePath(loc.code)"
                    :to="$switchLocalePath(loc.code)"
                >
                    {{ loc.code.toUpperCase() }}
                </NuxtLink>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ChevronDown, Globe, Search, X } from "lucide-vue-next";
const { locale, setLocale, locales } = useI18n();
const isOpen = ref(false);
const selectorRef = ref(null);

// Close on outside click
onMounted(() => {
    document.addEventListener("click", (e) => {
        if (!selectorRef.value?.contains(e.target)) isOpen.value = false;
    });
});
onUnmounted(() => {
    document.removeEventListener("click", () => {});
});
</script>

<style>
.locale-selector {
    position: relative;
    display: flex;
    align-items: center;
    gap: 6px;
    background-color: var(--color-bg);
}

.locale-current {
    display: flex;
    align-items: center;
    gap: 4px;
    font-family: var(--font-sans);
    font-size: 14px;
    font-weight: 500;
    color: var(--color-text);
    cursor: default;
    padding: 4px;
    text-transform: uppercase;
    user-select: none;
}

.locale-selector:hover .locale-current {
    color: var(--color-primary);
    background-color: var(--color-bg);
}

.locale-current svg {
    transition: transform 0.2s ease;
}

.locale-selector:hover .locale-current svg {
    transform: rotate(180deg);
}

.locale-dropdown {
    display: flex;
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    background-color: var(--color-bg);
    border: 1px solid var(--color-border);
    border-radius: 6px;
    overflow: hidden;
    z-index: 100;
    min-width: 100%;
    opacity: 0;
    pointer-events: none;
    transform: translateY(-4px);
    transition:
        opacity 0.15s ease,
        transform 0.15s ease;
}

.locale-selector:hover .locale-dropdown {
    opacity: 1;
    pointer-events: auto;
    transform: translateY(0);
}

.locale-dropdown a {
    font-family: var(--font-sans);
    font-size: 14px;
    font-weight: 500;
    color: var(--color-text);
    text-decoration: none;
    padding: 6px 12px;
    text-transform: uppercase;
    white-space: nowrap;
}

.locale-dropdown a:hover,
.locale-dropdown a.router-link-active {
    color: var(--color-primary);
    background: var(--color-surface);
}
</style>
