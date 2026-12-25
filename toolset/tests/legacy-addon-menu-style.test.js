const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const postcss = require('postcss');

const css = fs.readFileSync(path.resolve(__dirname, '../../src/app/_next/static/css/22c667b0d9a01a95.css'), 'utf8');
const menu = ':is(._menuItem_1t42m_20, .EiyUV4aCJzpfNzuihfMM)';
const icon = ':is(._icon_1t42m_2, .vqAVPWFJlhAOleK_SLk4)';
const rules = postcss.parse(css);

function declaration(selector, property, value) {
    let found = false;
    rules.walkRules(rule => {
        if (!rule.selectors.includes(selector)) return;
        rule.walkDecls(property, decl => {
            if (decl.value === value) found = true;
        });
    });
    assert.ok(found, `${selector} must have ${property}: ${value}`);
}

test('legacy addon context-menu rows share native dimensions, theme colors and interaction states', () => {
    declaration(menu, 'width', '100%');
    declaration(menu, 'background-color', 'transparent');
    declaration(menu, 'color', 'var(--ym-controls-color-primary-text-enabled)');
    declaration(menu, 'padding', 'var(--ym-spacer-size-xs)');
    declaration(icon, 'margin-inline-end', 'var(--ym-spacer-size-s)');
    declaration(`${menu}:not(:disabled):hover`, 'background-color', 'var(--ym-surface-color-primary-enabled-list)');
    declaration(`${menu}:not(:disabled):hover ${icon}`, 'color', 'var(--ym-controls-color-primary-text-enabled_variant)');
    declaration(`${menu}:not(:disabled):focus-visible`, 'box-shadow', 'none');
    declaration(`${menu}:not(:disabled):focus-visible ${icon}`, 'color', 'var(--ym-controls-color-primary-text-enabled_variant)');
    declaration(`${menu}:disabled`, 'color', 'var(--ym-controls-color-primary-on_default-disabled)');
    // Native controls cannot be changed independently of the legacy alias, including mobile rules.
    rules.walkRules(rule => {
        assert.equal(rule.selector.replaceAll(menu, '').includes('._menuItem_1t42m_20'), false, rule.selector);
        assert.equal(rule.selector.replaceAll(icon, '').includes('._icon_1t42m_2'), false, rule.selector);
    });
});
