export function useCustomerStories(locale) {
  function baseQuery() {
    return queryCollection('jsonPages')
      .where('lang', '=', toValue(locale))
      .where('pageType', '=', 'customer_stories')
  }

  async function queryCustomerStories() {
    return await baseQuery().all()
  }

  async function queryCustomerStory(slug) {
    const stories = await baseQuery().all()
    const target = toValue(slug)

    return stories.find(story => story.stem.split('/')[2] === target)
  }

  return { queryCustomerStories, queryCustomerStory }
}