import { describe, test, expect, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { ref, h, defineComponent } from 'vue'
import LightBox from '@/LightBox.vue'

import { mediaWithNineImages } from '../fixtures'

describe('LightBox - exposed methods', () => {
  let wrapper
  let lightbox

  function mountParent() {
    lightbox = ref(null)
    const Parent = defineComponent({
      setup: () => () =>
        h(LightBox, { ref: lightbox, media: mediaWithNineImages })
    })
    wrapper = mount(Parent)
    return lightbox.value
  }

  const currentSrc = () => wrapper.find('img.vib-image').attributes('src')

  afterEach(() => {
    wrapper.unmount()
    document.querySelector('html').classList.remove('no-scroll')
    document.querySelector('body').classList.remove('vib-open')
  })

  test('exposes nextImage, previousImage and closeLightBox', () => {
    const exposed = mountParent()

    expect(typeof exposed.nextImage).toBe('function')
    expect(typeof exposed.previousImage).toBe('function')
    expect(typeof exposed.closeLightBox).toBe('function')
  })

  test('nextImage moves to the next media', async () => {
    const exposed = mountParent()

    exposed.nextImage()
    await wrapper.vm.$nextTick()

    expect(currentSrc()).toBe(mediaWithNineImages[1].src)
  })

  test('previousImage moves to the previous media', async () => {
    const exposed = mountParent()

    exposed.nextImage()
    await wrapper.vm.$nextTick()
    exposed.previousImage()
    await wrapper.vm.$nextTick()

    expect(currentSrc()).toBe(mediaWithNineImages[0].src)
  })

  test('closeLightBox closes the lightbox', async () => {
    const exposed = mountParent()

    expect(wrapper.find('.vib-container').element.style.display).not.toBe('none')

    exposed.closeLightBox()
    await wrapper.vm.$nextTick()

    expect(wrapper.find('.vib-container').element.style.display).toBe('none')
  })
})
