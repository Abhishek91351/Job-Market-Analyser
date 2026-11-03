# Job Market Analyzer

A web application that analyzes job-market data and generates meaningful insights using AI. Users can upload job datasets, explore trends through interactive visualizations, and get AI-generated summaries to better understand the job market.

## Features

- **Dataset Upload:** Upload job-market datasets in Excel format.
- **Data Processing:** Process uploaded files using Node.js, Express, and Multer.
- **Market Analysis:** Analyze job listings to identify useful trends and patterns.
- **Interactive Visualizations:** Display insights and trends using Recharts.
- **AI-Powered Insights:** Use the Groq API to generate summaries and insights from job data.
- **PDF Processing:** Support PDF parsing using PDF.js.

## Tech Stack

### Frontend
- React.js
- Vite
- Recharts

### Backend
- Node.js
- Express.js
- Multer
- XLSX
- PDF.js
- Groq API

## Project Structure

```text
Job-Market-Analyzer/
├── client/
│   ├── src/
│   └── package.json
├── server/
│   ├── routes/
│   ├── uploads/
│   ├── server.js
│   └── package.json
└── README.md
```

*Adjust the folder names above to match your actual project structure.*

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd Job-Market-Analyzer
```

### 2. Install dependencies

Install the frontend and backend dependencies in their respective directories:

```bash
cd client
npm install
```

```bash
cd ../server
npm install
```

### 3. Configure environment variables

Create a `.env` file in the backend directory:

```env
PORT=8000
GROQ_API_KEY=your_groq_api_key
```

Keep your API key private. Do not commit your `.env` file.

### 4. Run the application

Start the backend:

```bash
cd server
npm run dev
```

Start the frontend in another terminal:

```bash
cd client
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/jobs` | Upload and process job-market data |

## How It Works

1. Upload a job-market dataset.
2. The backend processes the uploaded file.
3. The application analyzes the available job data.
4. Recharts displays the results through interactive visualizations.
5. The Groq API generates AI-powered summaries and insights.

## Future Improvements

- Add more job-market analytics and filters.
- Support additional dataset formats.
- Improve data visualization and reporting.
- Add advanced filtering by job role, location, and experience.
- Enhance AI-generated recommendations.

## Author

**Abhishek Yadav**

- GitHub: [Abhishek91351](https://github.com/Abhishek91351)
