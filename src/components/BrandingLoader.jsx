import { useEffect } from 'react';
import airlineConfig from '../config/airline.config.json';

const BrandingLoader = () => {
    useEffect(() => {
        // Apply theme colors from configuration
        const applyThemeColors = (theme = 'light') => {
            const colors = airlineConfig.branding?.colors?.[theme];
            
            if (!colors) {
                console.warn(`Theme '${theme}' colors not found in configuration`);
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

        // Initialize theme colors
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

        // SEO Configuration
        if (airlineConfig.seo?.title) {
            const lang = navigator.language.substring(0, 2).toUpperCase();
            document.title = airlineConfig.seo.title[lang] || airlineConfig.seo.title.ES || `${airlineConfig.airline.name} VA`;
        }

        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription && airlineConfig.seo?.description) {
            const lang = navigator.language.substring(0, 2).toUpperCase();
            metaDescription.content = airlineConfig.seo.description[lang] || airlineConfig.seo.description.ES || '';
        }

        const metaKeywords = document.querySelector('meta[name="keywords"]');
        if (metaKeywords && airlineConfig.seo?.keywords) {
            const lang = navigator.language.substring(0, 2).toUpperCase();
            metaKeywords.content = airlineConfig.seo.keywords[lang] || airlineConfig.seo.keywords.ES || '';
        }

        const ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle && airlineConfig.seo?.title) {
            const lang = navigator.language.substring(0, 2).toUpperCase();
            ogTitle.content = airlineConfig.seo.title[lang] || airlineConfig.seo.title.ES || '';
        }

        const ogDescription = document.querySelector('meta[property="og:description"]');
        if (ogDescription && airlineConfig.seo?.description) {
            const lang = navigator.language.substring(0, 2).toUpperCase();
            ogDescription.content = airlineConfig.seo.description[lang] || airlineConfig.seo.description.ES || '';
        }

        const ogSiteName = document.querySelector('meta[property="og:site_name"]');
        if (ogSiteName) {
            ogSiteName.content = airlineConfig.airline?.name || 'Virtual Airline';
        }

        const twitterTitle = document.querySelector('meta[property="twitter:title"]');
        if (twitterTitle) {
            twitterTitle.content = `${airlineConfig.airline?.name || 'VA'} - ${airlineConfig.airline?.icaoCode || ''}`;
        }

        const twitterDescription = document.querySelector('meta[property="twitter:description"]');
        if (twitterDescription && airlineConfig.seo?.description) {
            const lang = navigator.language.substring(0, 2).toUpperCase();
            twitterDescription.content = airlineConfig.seo.description[lang] || airlineConfig.seo.description.ES || '';
        }

        const twitterImageAlt = document.querySelector('meta[property="twitter:image:alt"]');
        if (twitterImageAlt) {
            twitterImageAlt.content = `${airlineConfig.airline?.name || 'VA'} Logo`;
        }

        // Cleanup observer on unmount
        return () => {
            observer.disconnect();
        };
    }, []);

    return null;
};

export default BrandingLoader;