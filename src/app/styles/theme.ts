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
  components: {
    button: {
      colorScheme: {
        light: {
          root: {
            secondary: {
              background: '{surface.0}',
              hoverBackground: '{surface.50}',
              borderColor: '{surface.300}',
              hoverBorderColor: '{surface.400}'
            },
          },
        },
      },
    },
  },
})

export default FreeminderPreset
