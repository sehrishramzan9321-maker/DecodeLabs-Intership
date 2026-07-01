/**
 * Rule-Based AI Chatbot — Frontend Logic
 */
(function() {
    'use strict';

    const chatBox = document.getElementById('chat-box');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const clearBtn = document.getElementById('clear-chat');
    const typingIndicator = document.getElementById('typing-indicator');

    let isProcessing = false;

    function getTime() {
        const now = new Date();
        let hours = now.getHours();
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12;
        return `${hours}:${minutes} ${ampm}`;
    }

    function scrollToBottom() {
        const wrapper = chatBox.parentElement;
        if (wrapper) wrapper.scrollTop = wrapper.scrollHeight;
    }

    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message fade-in`;
        const bubble = document.createElement('div');
        bubble.className = 'message-bubble';
        bubble.textContent = text;
        const time = document.createElement('span');
        time.className = 'message-time';
        time.textContent = getTime();
        messageDiv.appendChild(bubble);
        messageDiv.appendChild(time);
        chatBox.appendChild(messageDiv);
        void messageDiv.offsetWidth;
        scrollToBottom();
    }

    function showTyping() {
        typingIndicator.classList.add('active');
        scrollToBottom();
    }

    function hideTyping() {
        typingIndicator.classList.remove('active');
    }

    async function sendMessage() {
        const message = userInput.value.trim();
        if (!message || isProcessing) return;

        isProcessing = true;
        userInput.disabled = true;
        sendBtn.disabled = true;

        addMessage(message, 'user');
        userInput.value = '';
        userInput.focus();
        showTyping();

        try {
            // ✅ FIXED: using the correct endpoint "/get"
            const response = await fetch('/get', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: message }),
            });

            const data = await response.json();
            hideTyping();

            if (response.ok) {
                addMessage(data.response, 'bot');
            } else {
                addMessage(data.response || 'Oops! Something went wrong. 💜', 'bot');
            }
        } catch (error) {
            console.error('Chat error:', error);
            hideTyping();
            addMessage('Network error. Please check your connection. ✨', 'bot');
        } finally {
            isProcessing = false;
            userInput.disabled = false;
            sendBtn.disabled = false;
            userInput.focus();
        }
    }

    function clearChat() {
        while (chatBox.children.length > 0) {
            chatBox.removeChild(chatBox.lastChild);
        }
        addMessage("Hello! I'm your Rule Based AI Assistant. How can I help you today? 💜", 'bot');
        scrollToBottom();
    }

    function initWelcome() {
        chatBox.innerHTML = '';
        addMessage("Hello! I'm your Rule Based AI Assistant. How can I help you today? 💜", 'bot');
    }

    sendBtn.addEventListener('click', sendMessage);
    userInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    if (clearBtn) clearBtn.addEventListener('click', clearChat);

    initWelcome();
    userInput.focus();
})();