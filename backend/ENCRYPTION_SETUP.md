# Message Encryption Setup Guide

## Overview
Messages are now encrypted server-side using AES-256-GCM encryption. Text messages are encrypted before storage and automatically decrypted when retrieved.

## Setup Instructions

### 1. Generate Encryption Key
Run this command in your terminal to generate a secure 256-bit encryption key:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

This will output a 64-character hexadecimal string. Example:
```
a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1
```

### 2. Add to Environment Variables
Add the generated key to your `.env` file in the backend directory:

```env
MESSAGE_ENCRYPTION_KEY=your_generated_key_here
```

Replace `your_generated_key_here` with the actual key generated in step 1.

### 3. Restart Server
After adding the key, restart your backend server for the changes to take effect.

## How It Works

- **On Send**: When a user sends a message, the text is encrypted before being stored in the database
- **On Retrieve**: When messages are fetched, they are automatically decrypted before being sent to the client
- **Real-time Updates**: Messages sent via WebSocket are also decrypted before being emitted
- **Images**: Image URLs are stored as-is (not encrypted)
- **Flag**: The `isEncrypted` field indicates whether a message has been encrypted

## Security Notes

**Current Implementation:**
- ✅ Encryption at rest (messages encrypted in database)
- ✅ AES-256-GCM (authenticated encryption)
- ⚠️ NOT end-to-end encryption (server has encryption key)
- ⚠️ Single server-wide key (all users share the same key)

**Server Protection:**
- Keep the `MESSAGE_ENCRYPTION_KEY` secure and never commit it to version control
- Only add it to `.env` files that are in `.gitignore`
- Rotate the key periodically for enhanced security
- Use different keys for different environments (dev, staging, production)

## Database Migration (if needed)

If you already have unencrypted messages in the database and want to encrypt them:

```javascript
// Run this in your backend server (e.g., in a one-time migration script)
import Message from './src/models/Message.js';
import { encryptMessage } from './src/lib/encryption.js';

const migrateMessages = async () => {
  const messages = await Message.find({ isEncrypted: false, text: { $exists: true } });
  
  for (const msg of messages) {
    msg.text = encryptMessage(msg.text);
    msg.isEncrypted = true;
    await msg.save();
  }
  
  console.log(`Encrypted ${messages.length} messages`);
};
```

## Testing

To test the encryption locally:

1. Make sure `MESSAGE_ENCRYPTION_KEY` is set in your `.env` file
2. Send a test message through the UI
3. Check MongoDB to verify the message text is encrypted (should look like a JSON object with `iv`, `ciphertext`, and `authTag`)
4. Retrieve the messages to verify they decrypt properly
5. Check the browser console/network tab to confirm decrypted messages are sent to the frontend

## Troubleshooting

**Messages showing as "[object Object]":**
- Ensure `MESSAGE_ENCRYPTION_KEY` is set correctly in `.env`
- Check that the encryption key is a valid 64-character hex string

**"Failed to decrypt message" errors:**
- The encryption key may have changed or been lost
- Check that `MESSAGE_ENCRYPTION_KEY` matches what was used to encrypt the messages
- All existing encrypted messages will fail to decrypt with a different key

**No encryption happening:**
- Check that `MESSAGE_ENCRYPTION_KEY` is set in `.env`
- Watch for the warning message on server startup
- Restart the server after setting the key
