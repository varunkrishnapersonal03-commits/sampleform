const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware to parse JSON and form-data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from the 'public' folder
app.use(express.static('public'));

// Create 'saved-data' directory if it doesn't exist
const dataDir = path.join(__dirname, 'saved-data');
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir);
}

// POST endpoint to handle form submission
app.post('/submit', (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ success: false, message: 'All fields are required.' });
    }

    const timestamp = new Date().toISOString();
    const timestampStr = new Date().toLocaleString();
    const csvFilePath = path.join(dataDir, 'submissions.csv');

    // Function to escape CSV values (wraps in quotes and escapes internal quotes)
    const escapeCSV = (val) => `"${String(val).replace(/"/g, '""')}"`;

    // Create the CSV row
    const csvRow = `${escapeCSV(name)},${escapeCSV(email)},${escapeCSV(message)},${escapeCSV(timestampStr)}\n`;

    // Write individual JSON file (optional, but keeping it for now)
    const jsonFileName = `submission-${timestamp.replace(/[:.]/g, '-')}.json`;
    const jsonFilePath = path.join(dataDir, jsonFileName);

    const dataToSave = { name, email, message, timestamp: timestampStr };

    // Append to CSV file
    const writeCSV = () => {
        // If file doesn't exist, add the header first
        if (!fs.existsSync(csvFilePath)) {
            const header = "Name,Email,Message,Timestamp\n";
            fs.writeFileSync(csvFilePath, header);
        }
        fs.appendFileSync(csvFilePath, csvRow);
    };

    fs.writeFile(jsonFilePath, JSON.stringify(dataToSave, null, 2), (err) => {
        if (err) {
            console.error('Error saving JSON:', err);
            return res.status(500).json({ success: false, message: 'Failed to save data.' });
        }

        try {
            writeCSV();
            console.log(`Data saved to JSON and CSV`);
            res.json({ success: true, message: 'Form submitted! Data added to Excel (CSV) file.' });
        } catch (csvErr) {
            console.error('Error saving CSV:', csvErr);
            res.status(500).json({ success: false, message: 'Saved JSON but failed to update Excel file.' });
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log(`Form data will be saved in: ${dataDir}`);
});
