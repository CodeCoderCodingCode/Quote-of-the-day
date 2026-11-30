document.addEventListener('DOMContentLoaded', () => {
    // Elemente für die neuen Inputs
    const limitSlider = document.getElementById('limitSlider');
    const minLengthSlider = document.getElementById('minLengthSlider');
    const maxLengthSlider = document.getElementById('maxLengthSlider');
    const tagsField = document.getElementById('tagsField');
    const authorField = document.getElementById('authorField');
    const textField = document.getElementById('textField');

    // Elemente für die Buttons und das Response-Feld
    const submitButton = document.getElementById('submitButton');
    const copyButton = document.getElementById('copyButton');
    const responseField = document.getElementById('responseField');

    // Slider-Werte dynamisch anzeigen
    const limitValue = document.getElementById('limitValue');
    const minLengthValue = document.getElementById('minLengthValue');
    const maxLengthValue = document.getElementById('maxLengthValue');

    limitSlider.addEventListener('input', () => {
        limitValue.textContent = limitSlider.value;
    });

    minLengthSlider.addEventListener('input', () => {
        minLengthValue.textContent = minLengthSlider.value;
    });

    maxLengthSlider.addEventListener('input', () => {
        maxLengthValue.textContent = maxLengthSlider.value;
    });

    // Submit-Button Logik
    submitButton.addEventListener('click', function () {
        const limit = limitSlider.value;
        const minLength = minLengthSlider.value;
        const maxLength = maxLengthSlider.value;
        const tags = tagsField.value.trim();
        const author = authorField.value.trim();
        const text = textField.value.trim();

        // Clear Inputs nach Absenden
        tagsField.value = '';
        authorField.value = '';
        textField.value = '';

        // Nur die nicht-leeren Werte an die API übergeben
        const params = {};
        if (tags) params.tags = tags;
        if (author) params.author = author;
        if (text) params.query = text;
        params.limit = limit;
        params.minLength = minLength;
        params.maxLength = maxLength;

        // API-Aufruf ausführen
        getResponse(params)
            .then(response => {
                const pre = document.createElement('pre');
                pre.textContent = response;
                responseField.replaceChildren(pre);
                copyButton.disabled = false; // Kopieren aktivieren
            })
            .catch(error => {
                responseField.textContent = `Fehler: ${error.message}`;
                copyButton.disabled = true; // Kopieren deaktivieren
            });
    });

    // API-Aufruf
    async function getResponse(params) {
        const baseUrl = 'https://api.quotable.io/quotes/random';
        const queryString = new URLSearchParams(params).toString();
        const response = await fetch(`${baseUrl}?${queryString}`);

        if (!response.ok) {
            throw new Error(`Netzwerkantwort war nicht ok: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        return JSON.stringify(data, null, 2);
    }

    // Kopieren-Button Logik
    copyButton.addEventListener('click', function () {
        const responseText = responseField.innerText;
        if (responseText) {
            navigator.clipboard
                .writeText(responseText)
                .then(() => {
                    alert('Antwort wurde kopiert!');
                })
                .catch(err => {
                    alert('Fehler beim Kopieren: ' + err);
                });
        } else {
            alert('Keine Antwort zum Kopieren vorhanden.');
        }
    });
});
