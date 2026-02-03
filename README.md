# 🚀 TubeOptima AI

**TubeOptima AI** is an intelligent, event-driven agent that analyzes YouTube channels to generate high-CTR, SEO-optimized title alternatives. Built with a modern serverless architecture, it leverages **Gemini 2.0 Flash** to provide creators with data-backed creative insights in real-time.

**🔗 [Live Demo](https://motia-frontend.vercel.app/)**

---

## ✨ Features

* **Intelligent Channel Analysis:** Resolves YouTube handles and fetches recent video metadata using the YouTube Data API.
* **AI-Powered Title Generation:** Utilizes **Google Gemini 2.0 Flash** and **Gemma 3** to generate creative title suggestions with detailed rationales.
* **Event-Driven Architecture:** Built on the **Motia** framework to handle complex, asynchronous background tasks without blocking the user interface.
* **Real-Time Progress Tracking:** Aesthetic React frontend with glassmorphism UI and Framer Motion animations that poll for live job status updates.
* **Automated Delivery:** Sends a beautifully formatted HTML report of suggested titles directly to the user's email via **Resend**.

---

## 🛠️ Technical Stack

* **Frontend:** React.js, Tailwind CSS, Framer Motion, Lucide React.
* **Backend:** TypeScript, **Motia** (Serverless Event Framework).
* **AI Models:** Google Gemini 2.0 Flash, Gemma 3.
* **Database/State:** AWS DynamoDB (via Motia State Management).
* **APIs:** YouTube Data API v3, Resend API.

---

## 🏗️ Architecture

TubeOptima follows a decoupled **Event-Driven Architecture (EDA)**. Instead of a standard REST API, the backend is organized into "Steps" that communicate via events:

1.  **Submit Step (`POST /submit`):** Validates input and initializes a unique Job ID in DynamoDB.
2.  **Resolve Channel Step:** Asynchronously fetches channel details from YouTube.
3.  **Fetch Videos Step:** Retrieves the latest video metadata.
4.  **AI Generation Step:** Processes titles through Gemini AI with strict JSON schema validation.
5.  **Mail Step:** Formats and sends the final results to the user.
6.  **Status Endpoint:** Provides real-time job updates to the React frontend.

---

## 🚀 Getting Started

### Prerequisites

* Node.js (v18+)
* Motia CLI (`npm install -g motia`)
* API Keys: Google AI (Gemini), YouTube Data API, Resend.

### Backend Setup

1.  Clone the repository:
    ```bash
    git clone [https://github.com/daksh0269/motia-backend-ai-project.git](https://github.com/daksh0269/motia-backend-ai-project.git)
    cd motia-backend-ai-project
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Configure environment variables in `.env`:
    ```env
    YOUTUBE_API_KEY=your_key
    GEMINI_API_KEY=your_key
    RESEND_API_KEY=your_key
    ```
4.  Deploy to Motia:
    ```bash
    npx motia deploy
    ```

### Frontend Setup

1.  Navigate to the client directory.
2.  Install dependencies: `npm install`.
3.  Start the development server: `npm run dev`.

---

## 👨‍💻 Author

**Daksh Jaisingh**
* **GitHub:** [@daksh0269](https://github.com/daksh0269)
* **LinkedIn:** [Daksh Jaisingh](https://www.linkedin.com/in/daksh-jaisingh-191657369/)

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.
