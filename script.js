const askButton = document.getElementById("askButton");
const userInput = document.getElementById("userInput");
const responseBox = document.getElementById("response");

const API_KEY = "PASTE_YOUR_API_KEY_HERE";

askButton.addEventListener("click", async () => {

    const question = userInput.value.trim();

    if (!question) {
        alert("Please enter your question");
        return;
    }

    responseBox.innerHTML += `<p><b>You:</b> ${question}</p>`;
    userInput.value = "";

    responseBox.innerHTML += `<p><b>Sarkar Sathi AI:</b> Thinking...</p>`;

    try {
        const response = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" + API_KEY,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [
                                {
                                    text: "You are Sarkar Sathi AI. Help users with information about Indian government schemes and services. Answer simply in Hindi. User question: " + question
                                }
                            ]
                        }
                    ]
                })
            }
        );

        const data = await response.json();

        if (data.error) {
            responseBox.innerHTML += `<p><b>Error:</b> ${data.error.message}</p>`;
            return;
        }

        const aiReply = data.candidates[0].content.parts[0].text;

        responseBox.innerHTML += `<p><b>Sarkar Sathi AI:</b> ${aiReply}</p>`;

    } catch (error) {
        responseBox.innerHTML += `<p><b>Error:</b> Something went wrong.</p>`;
        console.log(error);
    }

});
