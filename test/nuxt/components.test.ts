import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import FeatureCard from '../../app/components/FeatureCard.vue'
import ComboCard from '../../app/components/ComboCard.vue'
import { BookOpen } from 'lucide-vue-next'

describe('FeatureCard', () => {
  it('renders the title and description', () => {
    const wrapper = mount(FeatureCard, {
      props: {
        icon: BookOpen,
        title: 'Test Title',
        description: 'Test Description'
      }
    })

    expect(wrapper.find('.feature-title').text()).toBe('Test Title')
    expect(wrapper.find('p').text()).toBe('Test Description')
    expect(wrapper.findComponent(BookOpen).exists()).toBe(true)
  })
})

describe('ComboCard', () => {
  it('renders the title, description, and tags', () => {
    const wrapper = mount(ComboCard, {
      props: {
        title: 'Test Combo',
        description: 'Test Description',
        tags: ['Tag1', 'Tag2']
      }
    })

    expect(wrapper.find('.combo-title').text()).toBe('Test Combo')
    expect(wrapper.find('.combo-description').text()).toBe('Test Description')
    const tags = wrapper.findAll('.tag')
    expect(tags).toHaveLength(2)
    expect(tags[0].text()).toBe('Tag1')
    expect(tags[1].text()).toBe('Tag2')
  })
})
