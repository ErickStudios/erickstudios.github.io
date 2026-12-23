const rules = document.styleSheets[0].cssRules;

const css = Object.fromEntries(
    [...rules]
        .filter(rule => rule.selectorText)
        .map(rule => [rule.selectorText, rule.style])
);
window.styleThemeMode = false;

function init(darkMode = false) {
    let headerColor = darkMode ? '#333333' : '#dedede';
    let bodyColorBg = darkMode ? '#383838' : '#d6d6d6';
    let textStandartColor = darkMode ? '#dedede' : '#333333';

    css['header'].backgroundColor = headerColor;
    css['body'].backgroundColor = bodyColorBg;
    css['.content'].backgroundColor = bodyColorBg;
    css['.textStandart'].color = textStandartColor;

    css['button.herfaneiro:hover'].color = bodyColorBg;
    css['button.herfaneiro:hover'].backgroundColor = textStandartColor;
    css['button.herfaneiro:hover .textStandart'].color = bodyColorBg;
}
init(window.styleThemeMode)
window.reloadStyle = init;