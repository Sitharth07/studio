# Aptia - Pension Scheme Compliance Analysis

This is a Next.js-based enterprise prototype for pension scheme compliance analysis, built and refined in Firebase Studio. It features a high-density, AI-driven workspace for scheme analysts and a robust administrative console for project management.

## Getting Started

To run this project locally after downloading:

1.  **Extract the Files**: Unzip the project folder to your local machine.
2.  **Install Dependencies**:
    ```bash
    npm install
    ```
3.  **Environment Setup**:
    Create a `.env` file in the root directory and add your Gemini API Key:
    ```env
    GOOGLE_GENAI_API_KEY=your_api_key_here
    ```
4.  **Launch Development Server**:
    ```bash
    npm run dev
    ```
5.  **Access the Application**:
    Open [http://localhost:9002](http://localhost:9002) (or the port specified in your terminal) to view the app.

## Key Features
- **Intelligent Workspace**: Hierarchical CCW field selection with AI-powered extraction.
- **Evidence Pane**: Side-by-side document viewing with highlighted source citations.
- **Project Switcher**: Enterprise-grade, searchable project panel with pinning capabilities.
- **Activity Log**: Comprehensive traceability for audits, showing AI results and human overrides.
- **System Logs**: Technical observability for monitoring system health and latency.
- **Admin Console**: Full management of Clients, Projects, and Ingestion pipelines.

## Credentials for Prototype
- **Admin Access**: Use `admin` / `admin`
- **User Access**: Use `user` / `user`

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS & ShadCN UI
- **AI Framework**: Genkit with Gemini 2.5 Flash
- **Icons**: Lucide React
- **Typography**: Inter (Enterprise Standard)
