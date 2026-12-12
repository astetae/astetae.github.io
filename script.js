document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('feedbackForm');
    const statusText = document.getElementById('formStatus');
    const messagesList = document.getElementById('messagesList');
    loadSavedMessages();
	form.addEventListener('submit', async function (event) {
        event.preventDefault();

        const name = document.getElementById('userName').value.trim();
        const type = document.getElementById('messageType').value;
        const message = document.getElementById('messageText').value.trim();
        const formData = new FormData(form);

        statusText.textContent = 'Надсилання повідомлення...';
        statusText.style.color = '#b30077';

        try {
            const response = await fetch(form.action, {
                method: form.method,
                body: formData,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                statusText.textContent = 'Ваше повідомлення успішно надіслано.';
                statusText.style.color = '#2ecc71';

                const newMessage = { name, type, text: message };
                renderMessage(newMessage);
                saveMessage(newMessage);
                form.reset();
            } else {
                statusText.textContent = 'Помилка відправки.';
                statusText.style.color = '#e74c3c';
            }
        } catch (error) {
            statusText.textContent = 'Помилка мережі. Перевірте підключення до інтернету.';
            statusText.style.color = '#e74c3c';
        }
    });

    function renderMessage(msg) {
        const emptyMsg = messagesList.querySelector('.empty-msg');
        if (emptyMsg) emptyMsg.remove();

        const card = document.createElement('div');
        card.className = 'message-card';
        card.setAttribute('data-type', msg.type);

        const header = document.createElement('div');
        header.className = 'message-header';

        const authorSpan = document.createElement('span');
        authorSpan.className = 'message-author';
        authorSpan.textContent = msg.name;

        const badgeSpan = document.createElement('span');
        badgeSpan.className = 'message-badge';
        badgeSpan.textContent = msg.type;

        const textP = document.createElement('p');
        textP.className = 'message-text';
        textP.textContent = msg.text;

        header.appendChild(authorSpan);
        header.appendChild(badgeSpan);
        card.appendChild(header);
        card.appendChild(textP);

        messagesList.prepend(card);
    }

    function saveMessage(msg) {
        const saved = JSON.parse(localStorage.getItem('bookpicker_feedbacks')) || [];
        saved.push(msg);
        localStorage.setItem('bookpicker_feedbacks', JSON.stringify(saved));
    }

    function loadSavedMessages() {
        const saved = JSON.parse(localStorage.getItem('bookpicker_feedbacks')) || [];
        saved.forEach(msg => renderMessage(msg));
    }
});