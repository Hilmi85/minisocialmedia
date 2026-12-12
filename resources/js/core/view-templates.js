export function bladeTemplateHtml(name) {
    const template = document.querySelector(`[data-blade-template="${name}"]`);

    if (!template) {
        throw new Error(`Template Blade "${name}" tidak ditemukan.`);
    }

    return template.innerHTML.trim();
}

export function renderBladeTemplate(container, name) {
    container.innerHTML = bladeTemplateHtml(name);
}
