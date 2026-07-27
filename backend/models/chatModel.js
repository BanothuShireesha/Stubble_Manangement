const db = require("../config/db");

// Send a message
const sendMessage = (data, callback) => {

    const sql = `
        INSERT INTO chats
        (sender_id, receiver_id, sender_role, receiver_role, message, voice_url)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [
        data.sender_id,
        data.receiver_id,
        data.sender_role,
        data.receiver_role,
        data.message || null,
        data.voice_url || null
    ], callback);

};


// Get conversation between two users
const getConversation = (senderId, receiverId, callback) => {

    const sql = `
        SELECT *
        FROM chats
        WHERE
        (sender_id=? AND receiver_id=?)
        OR
        (sender_id=? AND receiver_id=?)
        ORDER BY created_at ASC
    `;

    db.query(sql,
    [
        senderId,
        receiverId,
        receiverId,
        senderId
    ], callback);

};


module.exports = {

    sendMessage,

    getConversation

};