import { toValue } from 'vue'

export function useStudios(locale, type) {
<<<<<<< HEAD
  function fetchStudios() {
    return queryCollection('jsonPages')
      .where('lang', '=', toValue(locale))
      .where('pageType', '=', 'studios')
      .all()
=======
  async function buildStudiosQuery() {
    const res = await queryCollection('jsonPages')
      .where('lang', '=', locale.value)
      .where('pageType', '=', 'studios')
      .all()

    if (!type.value) return res
    // meta.type is either a single type or an array of types
    return res.filter(studio => studio.meta.type.includes(type.value))
>>>>>>> main
  }

  async function buildStudiosQuery() {
    const studios = await fetchStudios()
    const t = toValue(type)

    if (!t) return studios

    return studios.filter(studio => {
      const studioType = studio.meta?.type
      return studioType === t || studioType?.includes?.(t)
    })
  }

  async function queryStudio(slug) {
    const studios = await fetchStudios()
    const s = toValue(slug)

    return studios.find(studio => studio.stem.split('/')[2] === s)
  }

  return { buildStudiosQuery, queryStudio }
}