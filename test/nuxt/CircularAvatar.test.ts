import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import CircularAvatar from '../../app/components/CircularAvatar.vue'

describe('CircularAvatar', () => {
  it('renders the initial correctly', () => {
    const wrapper = mount(CircularAvatar, {
      props: {
        initial: 'G',
        bgColor: 'blue'
      }
    })

    expect(wrapper.find('.avatar-initial').text()).toBe('G')
  })

  it('applies the correct background color class', () => {
    const wrapper = mount(CircularAvatar, {
      props: {
        initial: 'G',
        bgColor: 'red'
      }
    })

    expect(wrapper.find('.circular-avatar').classes()).toContain('bg-red')
  })

  it('has a circular shape', () => {
    const wrapper = mount(CircularAvatar, {
      props: {
        initial: 'G',
        bgColor: 'green'
      }
    })

    expect(wrapper.find('.circular-avatar').classes()).toContain('is-circular')
  })
})
