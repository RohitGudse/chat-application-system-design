    function sendMessage() {
            const input = document.getElementById("messageInput");
            const messageText = input.value.trim();
            const chatBody = document.getElementById("chatBody");

            if (messageText === "") return;

            // User message
            const userMessage = document.createElement("div");
            userMessage.classList.add("message", "user");
            userMessage.innerHTML = `
        <p>${messageText}</p>
        <span class="time">${getTime()}</span>
    `;
            chatBody.appendChild(userMessage);

            input.value = "";
            chatBody.scrollTop = chatBody.scrollHeight;

            // Bot reply simulation
            setTimeout(() => {
                const botMessage = document.createElement("div");
                botMessage.classList.add("message", "bot");
                botMessage.innerHTML = `
            <p>${getBotReply(messageText)}</p>
            <span class="time">${getTime()}</span>
        `;
                chatBody.appendChild(botMessage);
                chatBody.scrollTop = chatBody.scrollHeight;
            }, 1000);
        }

        function getTime() {
            const now = new Date();
            return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        }

        function getBotReply(message) {
            const replies = [
                "That's interesting 😊",
                "Can you explain more?",
                "I'm here to help!",
                "Nice to hear from you 👍",
                "Okay, noted ✔️"
            ];
            return replies[Math.floor(Math.random() * replies.length)];
        }
