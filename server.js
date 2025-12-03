const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const nodemailer = require('nodemailer');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

const transporter = nodemailer.createTransport({
    service: 'gmail', // You can use other services like 'outlook', 'yahoo', etc.
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname)));

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/untitled-needleworks-careers';

mongoose.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected successfully'))
.catch(err => console.error('MongoDB connection error:', err));

const applicationSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    education: {
        type: String,
        required: true
    },
    resume: {
        type: String,
        required: true
    },
    certifications: String,
    role: {
        type: String,
        required: true
    },
    story: {
        type: String,
        required: true
    },
    availability: {
        type: String,
        required: true
    },
    howHeard: {
        type: String,
        required: true
    },
    referred: {
        type: String,
        required: true
    },
    referrer: String,
    workAuth: {
        type: String,
        required: true
    },
    timezone: {
        type: String,
        required: true
    },
    compensation: String,
    additional: String,
    submittedAt: {
        type: Date,
        default: Date.now
    }
});

const Application = mongoose.model('Application', applicationSchema);

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/api/applications', async (req, res) => {
    try {
        const application = new Application(req.body);
        await application.save();

        // Send welcome email
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: application.email,
            subject: 'Welcome to Untitled Needlework\'s - Application Received',
            html: `
                <p>Dear ${application.fullName},</p>
                <p>Welcome to Untitled Needlework's! We've received your application for the <b>${application.role}</b> role.</p>
                <p>Thank you for applying for this role. We will review your application and inform you of the results shortly.</p>
                <p>Best regards,</p>
                <p>The Untitled Needlework's Team</p>
            `
        };

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.error('Error sending email:', error);
            } else {
                console.log('Email sent:', info.response);
            }
        });

        res.status(201).json({
            message: 'Application submitted successfully',
            applicationId: application._id
        });
    } catch (error) {
        console.error('Error saving application:', error);
        res.status(500).json({
            message: 'Error submitting application',
            error: error.message
        });
    }
});

app.get('/api/applications', async (req, res) => {
    try {
        const applications = await Application.find().sort({ submittedAt: -1 });
        res.json(applications);
    } catch (error) {
        console.error('Error fetching applications:', error);
        res.status(500).json({
            message: 'Error fetching applications',
            error: error.message
        });
    }
});

app.get('/api/applications/:id', async (req, res) => {
    try {
        const application = await Application.findById(req.params.id);
        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }
        res.json(application);
    } catch (error) {
        console.error('Error fetching application:', error);
        res.status(500).json({
            message: 'Error fetching application',
            error: error.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
