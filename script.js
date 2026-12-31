
const userInput = document.getElementById("userInput");
const sendButton = document.getElementById("sendButton");
const messageArea = document.getElementById("messageArea");

// Axiom's temporary conversation memory.
const conversationHistory = [];

async function sendMessage() {
    const message = userInput.value.trim();

    if (!message) return;

    // Remove the initial placeholder.
    const placeholder = messageArea.querySelector(".placeholder");

    if (placeholder) {
        placeholder.remove();
    }

    // Display user's message.
    addMessage("You", message);

    userInput.value = "";
    sendButton.disabled = true;

    // Display loading message.
    const loading = addMessage("Axiom", "Thinking...");

    try {
        const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message,
                history: conversationHistory
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Request failed");
        }

        // Update Axiom's message.
        loading.textContent = data.reply;

        // Save both sides of the conversation.
        conversationHistory.push(
            {
                role: "user",
                parts: [{ text: message }]
            },
            {
                role: "model",
                parts: [{ text: data.reply }]
            }
        );

    } catch (error) {
        loading.textContent =
            "Sorry, something went wrong.";

        console.error("Axiom error:", error);

    } finally {
        sendButton.disabled = false;
        userInput.focus();
    }
}

// Create and display chat messages.
function addMessage(sender, message) {
    const element = document.createElement("p");

    // Assign different styles to each speaker.
    element.className = sender === "You"
        ? "user-message"
        : "axiom-message";

    element.textContent = message;

    messageArea.appendChild(element);

    // Automatically scroll to the newest message.
    messageArea.scrollTop = messageArea.scrollHeight;

    return element;
}

// Send button.
sendButton.addEventListener("click", sendMessage);

// Enter key.
userInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});
