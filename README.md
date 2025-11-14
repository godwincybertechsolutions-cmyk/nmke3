# New Manyatta Kenya - Property & Safaris

This is a modern, responsive web application for New Manyatta Kenya, a premier platform for buying, leasing, and renting properties, as well as offering bespoke tour and safari packages.

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need to have [Node.js](https://nodejs.org/) (version 18 or later) and [npm](https://www.npmjs.com/) installed on your machine.

### Installation

1.  **Clone the repository or download the files** into a new directory on your local machine.

2.  **Navigate to the project directory** in your terminal:
    ```bash
    cd path/to/your/project
    ```

3.  **Install the necessary dependencies** using npm:
    ```bash
    npm install
    ```
    This will download all the required packages like React, Vite, and Tailwind CSS.

### Running the Development Server

Once the installation is complete, you can start the local development server:

```bash
npm run dev
```

This command will start a hot-reloading development server. You can view your application by opening [http://localhost:5173](http://localhost:5173) (the port may vary if 5173 is in use) in your web browser. Any changes you make to the source code will be reflected in the browser automatically.

## Deploying to Vercel

[Vercel](https://vercel.com) is a great platform for deploying modern web applications like this one.

1.  **Sign up or Log in to Vercel:**
    If you don't have an account, create one at [vercel.com](https://vercel.com).

2.  **Install the Vercel CLI (Optional but Recommended):**
    For easier deployments, you can install the Vercel command-line interface globally.
    ```bash
    npm install -g vercel
    ```

3.  **Deploy from the Command Line:**
    Navigate to your project's root directory in the terminal and run:
    ```bash
    vercel
    ```
    The first time you run this, you will be prompted to log in to your Vercel account. Follow the on-screen prompts. Vercel will automatically detect that this is a Vite project, configure the build settings correctly, and deploy your site.

    Alternatively, you can connect your GitHub/GitLab/Bitbucket repository to Vercel for automatic deployments on every `git push`.

### Vercel Project Settings

Vercel should detect the correct settings automatically. If you need to configure them manually, use the following:

-   **Framework Preset:** `Vite`
-   **Build Command:** `npm run build`
-   **Output Directory:** `dist`
-   **Install Command:** `npm install`

That's it! Your website will be live on a Vercel URL.
