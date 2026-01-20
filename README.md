# Simple Local Form to Backend

A clean, working example of an HTML form that sends data to a local Node.js server and saves it as files on your computer.

## Project Structure
- `server.js`: The Node.js + Express backend.
- `public/`: Contains the frontend (HTML, CSS, JS).
- `saved-data/`: Automatically created folder where submissions are stored.

## How to Run the Server

1. Open a terminal (PowerShell, CMD, or VS Code Terminal).
2. Navigate to this project folder:
   ```bash
   cd "C:\Users\personal\Desktop\sample form to backend"
   ```
3. Run the server using Node.js:
   ```bash
   node server.js
   ```
4. You should see a message saying: `Server is running at http://localhost:3000`

## How to Open the HTML File

Once the server is running:
1. Open any web browser (Chrome, Edge, etc.).
2. Go to the following address:
   **[http://localhost:3000](http://localhost:3000)**

*(Note: Do not just double-click the `index.html` file in your folder, as it needs to be served by the Node server to communicate correctly.)*

## Where is the Data Saved?

Every time you submit the form, a new `.json` file is created inside the **`saved-data`** folder within this project directory.

Path: `C:\Users\personal\Desktop\sample form to backend\saved-data\`

## Troubleshooting

- **Server won't start?** Make sure you have Node.js installed. Run `node -v` to check.
- **Form won't submit?** Ensure the terminal running `node server.js` is still open and active.
