const chatModel = require("../models/chatModel");
const db = require("../config/db");

/* =========================================
SEND MESSAGE
========================================= */

exports.sendMessage = (req, res) => {

    const data = {
        sender_id: req.body.sender_id,
        receiver_id: req.body.receiver_id,
        sender_role: req.body.sender_role,
        receiver_role: req.body.receiver_role,
        message: req.body.message,
        voice_url: null
    };

    chatModel.sendMessage(data, (err, result) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Failed to send message",
                error: err
            });

        }

        res.json({
            success: true,
            message: "Message sent successfully"
        });

    });

};

/* =========================================
SEND VOICE MESSAGE
========================================= */

exports.sendVoiceMessage = (req, res) => {

    if (!req.file) {

        return res.status(400).json({
            success: false,
            message: "No voice file received."
        });

    }

    const data = {
        sender_id: req.body.sender_id,
        receiver_id: req.body.receiver_id,
        sender_role: req.body.sender_role,
        receiver_role: req.body.receiver_role,
        message: null,
        voice_url: "uploads/" + req.file.filename
    };

    chatModel.sendMessage(data, (err, result) => {

        if (err) {

            console.error(err);

            return res.status(500).json({
                success: false,
                message: "Failed to send voice message",
                error: err
            });

        }

        res.json({
            success: true,
            message: "Voice message sent successfully"
        });

    });

};


/* =========================================
GET CONVERSATION BETWEEN TWO USERS
========================================= */

exports.getConversation = (req, res) => {

    const senderId = req.params.senderId;
    const receiverId = req.params.receiverId;

    chatModel.getConversation(senderId, receiverId, (err, result) => {

        if (err) {

            return res.status(500).json({
                success: false,
                error: err
            });

        }

        res.json(result);

    });

};


/* =========================================
GET ALL CONVERSATIONS OF A USER
========================================= */

exports.getConversations = (req, res) => {

    const userId = req.params.userId;

    const sql = `

        SELECT

            u.id,
            u.name,
            c.message,
            c.voice_url,
            c.created_at

        FROM chats c

        JOIN users u

        ON (

            (c.sender_id = ? AND u.id = c.receiver_id)

            OR

            (c.receiver_id = ? AND u.id = c.sender_id)

        )

        ORDER BY c.created_at DESC

    `;

    db.query(sql, [userId, userId], (err, results) => {

        if (err) {

            console.log(err);

            return res.status(500).json(err);

        }

        const conversations = [];

        const added = new Set();

        results.forEach(row => {

            if (!added.has(row.id)) {

                added.add(row.id);

                conversations.push({

                    partner_id: row.id,

                    partner_name: row.name,

                    last_message: row.message ? row.message : "🎤 Voice message",

                    last_time: row.created_at

                });

            }

        });

        res.json(conversations);

    });

};