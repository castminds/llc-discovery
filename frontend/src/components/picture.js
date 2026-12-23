const IMAGE_FOLDER = 'src/assets/images';

function imageMarkup(name, description) {
    return `<img class="art" src="${IMAGE_FOLDER}/${name}.svg" alt="${description}">`;
}

/** Replace picture tokens such as `:apple:` with illustrations. */
export function renderPictures(text) {
    return text.replace(/:([a-z-]+):/g, (_, name) => imageMarkup(name, name));
}

/** Render an illustration that adds no information to nearby text. */
export function decoration(name) {
    return imageMarkup(name, '');
}
