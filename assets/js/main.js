const img = document.getElementById('cover');
const btn = document.getElementById('music-btn');
const colorThief = new ColorThief();

function getContrastColor(r, g, b) {
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 128 ? "black" : "white";
}

img.onload = () => {
    const colorThief = new ColorThief();
    const rgb = colorThief.getColor(img);
    console.log("Dominant Color =", rgb);
    btn.style.backgroundColor = `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
    const textColor = getContrastColor(rgb[0], rgb[1], rgb[2]);
    btn.style.color = textColor;
};


// اگر عکس را داینامیک عوض می‌کنی:
function setCover(src) {
    img.src = src;
}
