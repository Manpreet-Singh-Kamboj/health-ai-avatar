# Health AI Avatar Prototype

A web-based prototype for an AI avatar health coach interface, built with Next.js, Tailwind CSS, and Lottie React.

## How to Run the Prototype

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

> **Note:** Please use **Google Chrome** or another WebKit-based browser if you wish to test the Push-to-Talk (Speech-to-Text) feature, as it relies on the experimental `window.SpeechRecognition` API.

## Frontend Framework and Tools Used

- **Next.js (App Router)**: For the React framework and project structure.
- **Tailwind CSS**: For rapid, responsive styling and animations.
- **Shadcn UI**: Used for quick, premium UI elements.
- **Lottie React**: For rendering 5 distinct animated JSON avatar states.
- **Lucide React**: For SVG icons.
- **Web Speech API**:
  - `SpeechRecognition` for Push-to-Talk functionality.
  - `speechSynthesis` for Text-to-Speech playback.

## Avatar States

The avatar uses 5 distinct Lottie animations paired with CSS styling to represent different interaction states:

- **Idle**: Default styling and normal playback speed.
- **Listening**: Pulsating blue background glow (`animate-pulse`) and 1.5x playback speed.
- **Thinking**: Pulsating orange background glow and 0.5x playback speed.
- **Speaking**: Normal playback speed with a bright green background glow.
- **Supportive**: Scaled up slightly with a teal background glow to feel reassuring.
- **Warning**: Bouncing animation (`animate-bounce`), fast 1.5x playback speed, and an urgent red background glow.

## Push-to-Talk

The Push-to-Talk button utilizes the browser's native `SpeechRecognition` API (falling back to `webkitSpeechRecognition`).

- Pressing down on the button starts the microphone recording and changes the Avatar state to **Listening**.
- Releasing the button stops recording, automatically grabs the transcript, and sends it to the chat flow.
- _(If the browser does not support SpeechRecognition, it will alert the user, but they can still use the text input.)_

## Text-to-Speech

Text-to-Speech is implemented using the browser's native `window.speechSynthesis` API.

- Once the mock backend responds, the text is passed to `SpeechSynthesisUtterance`.
- The `onstart` event sets the Avatar state to **Speaking**.
- The `onend` event sets the Avatar to either **Supportive** or **Warning**, depending on the `emotion_state` returned by the mock backend.

## Feedback Form

The feedback form is accessible via the Three Dots button in the top right. It also automatically opens after the AI sends 5 continuous messages. It includes questions about UI usability, trust, and clarity, and logs the results to the browser console when submitted.

## Main Limitations

- **Browser Compatibility**: The Web Speech API for voice recognition (`SpeechRecognition`) is primarily supported only on Chrome/Edge. Safari and Firefox have limited or no support.
- **Mock Backend**: The responses are hardcoded based on simple keyword matching rather than a real LLM.
- **TTS Voices**: The `speechSynthesis` API relies on the operating system's built-in voices, which can sound robotic and vary greatly between different devices.
- **Avatar Fidelity**: We rely on a generic Lottie JSON combined with CSS filters/speeds rather than having custom-designed, state-specific Lottie animations for a single cohesive character.

## Future Improvements (4-Month Project)

If given 4 months, I would improve the following:

1. **Real AI Integration**: Connect the backend to a real RAG (Retrieval-Augmented Generation) pipeline using OpenAI or Claude APIs, streaming the text back to the client.
2. **Premium Text-to-Speech**: Integrate ElevenLabs or OpenAI TTS for highly realistic, emotional voice generation instead of browser TTS.
3. **Custom Avatar Engine**: Use tools Three.js to build an interactive 3D or high-fidelity 2D avatar that precisely lip-syncs to the audio.
4. **Robust Audio Pipeline**: Replace the native SpeechRecognition API with a robust WebRTC setup passing audio chunks to a backend Whisper API for highly accurate, browser-agnostic transcription.
5. **Backend Feedback DB**: Save the feedback form results to a real database (e.g., PostgreSQL or MongoDB) for product analytics.

---

## AI Tool Use Disclosure

- **AI Tools Used**: Google Antigravity and Cursor.
- **What I used them for**: The basic project setup was done with AI. Additionally, the Lottie Animation Files were generated and sourced using Google Antigravity and Cursor.
- **Parts of code/design AI-assisted**: Assistance was taken while working on the Push-to-Talk (Web Speech API) logic.
- **What I personally reviewed, modified, or validated**: The entire codebase while basic setup, and especially the Push-to-Talk functionality and state management, was thoroughly verified by me. I validated all AI suggestions, tweaked the responsive design, and ensured the prototype met all assignment requirements exactly.
