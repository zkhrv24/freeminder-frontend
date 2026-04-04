import { definePreset } from '@primeuix/themes'
import Aura from '@primeuix/themes/aura'

const FreeminderPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#edf4fc',
      100: '#d7e5f9',
      200: '#afccf3',
      300: '#8bb5ee',
      400: '#649be8',
      500: '#3b81e2', // основной акцент
      600: '#1e65c8',
      700: '#164c97',
      800: '#0e3162',
      900: '#071931',
      950: '#040d1b',
    },

    colorScheme: {
      light: {
        // primary: {
        //   color:         '#6B7AE0',
        //   contrastColor: '#ffffff',
        //   hoverColor:    '#5A68D0',
        //   activeColor:   '#4A57C0',
        // },

        // highlight: {
        //   background:      'rgba(107, 122, 224, 0.12)',
        //   focusBackground: 'rgba(107, 122, 224, 0.20)',
        //   color:           '#4A57C0',
        //   focusColor:      '#3A47B0',
        // },

        // Нейтральная шкала — холодно-лавандовые оттенки вместо серых
        surface: {
          0: '#ffffff',
          50: '#f6f7f9',
          100: '#eceef2',
          200: '#d9dde5',
          300: '#c2c8d4',
          400: '#a0a9bb',
          500: '#7d889e',
          600: '#5e6a80',
          700: '#455063',
          800: '#2d3547',
          900: '#181e2d',
          950: '#0d1119',
        },

        // text: {
        //   color:           '#2d2d4e',
        //   hoverColor:      '#1a1a35',
        //   mutedColor:      '#888899',
        //   hoverMutedColor: '#666677',
        // },

        // content: {
        //   background:      '#ffffff',
        //   hoverBackground: '#f5f5fc',
        //   borderColor:     '#e8e8f2',
        //   color:           '#2d2d4e',
        //   hoverColor:      '#1a1a35',
        // },

        // overlay: {
        //   select: {
        //     background:  '#ffffff',
        //     borderColor: '#e2e2f2',
        //     color:       '#2d2d4e',
        //   },
        //   popover: {
        //     background:  '#ffffff',
        //     borderColor: '#e2e2f2',
        //     color:       '#2d2d4e',
        //   },
        //   modal: {
        //     background:  '#ffffff',
        //     borderColor: '#e2e2f2',
        //     color:       '#2d2d4e',
        //   },
        // },

        // formField: {
        //   background:          '#ffffff',
        //   disabledBackground:  '#f0f0f8',
        //   filledBackground:    '#f5f5fc',
        //   borderColor:         '#dcdcee',
        //   hoverBorderColor:    '#6B7AE0',
        //   focusBorderColor:    '#6B7AE0',
        //   invalidBorderColor:  '#e57373',
        //   color:               '#2d2d4e',
        //   placeholderColor:    '#9999bb',
        //   shadow:              '0 0 0 3px rgba(107, 122, 224, 0.10)',
        // },

        list: {
          option: {
            focusBackground: 'rgba(107, 122, 224, 0.10)',
            selectedBackground: 'rgba(107, 122, 224, 0.16)',
            selectedFocusBackground: 'rgba(107, 122, 224, 0.22)',
            color: '#2d2d4e',
            focusColor: '#1a1a35',
            selectedColor: '#4A57C0',
            selectedFocusColor: '#3A47B0',
          },
        },

        navigation: {
          item: {
            focusBackground: 'rgba(107, 122, 224, 0.12)',
            activeBackground: 'rgba(107, 122, 224, 0.18)',
            color: '#4a4a6e',
            focusColor: '#4A57C0',
            activeColor: '#4A57C0',
          },
        },
      },
    },
  },
})

export default FreeminderPreset
