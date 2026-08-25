import airlineConfig from '../config/airline.config.json';

/**
 * Apply theme colors from airline configuration to CSS variables
 * @param {string} theme - 'light' or 'dark'
 */
export const applyThemeColors = (theme = 'light') => {
    const colors = airlineConfig.branding.colors[theme];
    
    if (!colors) {
        console.warn(`Theme '${theme}' not found in configuration`);
        return;
    }

    const root = document.documentElement;

    // Map configuration keys to CSS variable names
    const colorMap = {
        backgroundPrimary: '--background-primary',
        textPrimary: '--text-primary',
        backgroundSecondary: '--background-secondary',
        backgroundThird: '--background-third',
        textSecondary: '--text-secondary',
        accentPrimary: '--accent-primary',
        accentSecondary: '--accent-secondary',
        textThird: '--text-third',
        warningText: '--warning-text',
        warningBg: '--warning-bg',
        errorText: '--error-text',
        errorBg: '--error-bg',
        infoText: '--info-text',
        infoBg: '--info-bg',
        successText: '--success-text',
        successBg: '--success-bg'
    };

    // Apply each color as a CSS variable
    Object.entries(colorMap).forEach(([configKey, cssVar]) => {
        if (colors[configKey]) {
            root.style.setProperty(cssVar, colors[configKey]);
        }
    });
};

/**
 * Initialize theme colors based on current theme
 */
export const initializeThemeColors = () => {
    const currentTheme = document.body.getAttribute('data-theme') || 'light';
    applyThemeColors(currentTheme);

    // Watch for theme changes
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === 'attributes' && mutation.attributeName === 'data-theme') {
                const newTheme = document.body.getAttribute('data-theme') || 'light';
                applyThemeColors(newTheme);
            }
        });
    });

    observer.observe(document.body, {
        attributes: true,
        attributeFilter: ['data-theme']
    });

    return observer;
};
