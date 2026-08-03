document.addEventListener('DOMContentLoaded', () => {
    // FASE 1: I gambi crescono (dopo mezzo secondo dall'apertura)
    setTimeout(() => {
        document.getElementById('stem-center').style.height = '280px';
        document.getElementById('stem-left').style.height = '220px';
        document.getElementById('stem-right').style.height = '210px';
    }, 500);

    // FASE 2: Spuntano le foglie
    setTimeout(() => {
        const leaves = document.querySelectorAll('.leaf');
        leaves.forEach(leaf => {
            leaf.style.opacity = '1';
            leaf.style.transform = 'scale(1)';
        });
    }, 2000);

    // FASE 3: Sbocciano le rose
    setTimeout(() => {
        const roses = document.querySelectorAll('.rose-head');
        roses.forEach(rose => {
            rose.style.opacity = '1';
            rose.style.transform = 'scale(1)'; // Questo farà scattare l'effetto "sbocciare"
        });
    }, 3000);

    // FASE 4: La scritta scende e si illumina
    setTimeout(() => {
        const textContainer = document.getElementById('text-container');
        const text = document.getElementById('ti-amo');

        textContainer.style.top = '15%'; // Fa scendere la scritta
        text.style.opacity = '1'; // La rende visibile
    }, 5500); // Aspetta che i fiori siano sbocciati
});