import crypto from "crypto";

// Get the encryption key from environment variables
// Generate a key if needed: node -e "console.log(crypto.randomBytes(32).toString('hex'))"
const ENCRYPTION_KEY = process.env.MESSAGE_ENCRYPTION_KEY;

if (!ENCRYPTION_KEY) {
  console.warn(
    "WARNING: MESSAGE_ENCRYPTION_KEY not set in environment variables. Messages will not be encrypted."
  );
}

/**
 * Encrypts a message using AES-256-GCM
 * @param {string} text - The plain text message to encrypt
 * @returns {string} - Encrypted text as a JSON string containing iv, ciphertext, and authTag
 */
export const encryptMessage = (text) => {
  if (!text || !ENCRYPTION_KEY) {
    return text;
  }

  try {
    // Generate a random initialization vector
    const iv = crypto.randomBytes(16);

    // Create cipher using AES-256-GCM
    const cipher = crypto.createCipheriv(
      "aes-256-gcm",
      Buffer.from(ENCRYPTION_KEY, "hex"),
      iv
    );

    // Encrypt the message
    let encrypted = cipher.update(text, "utf8", "hex");
    encrypted += cipher.final("hex");

    // Get the authentication tag
    const authTag = cipher.getAuthTag();

    // Return encrypted data as JSON string
    return JSON.stringify({
      iv: iv.toString("hex"),
      ciphertext: encrypted,
      authTag: authTag.toString("hex"),
    });
  } catch (error) {
    console.error("Encryption error:", error);
    throw new Error("Failed to encrypt message");
  }
};

/**
 * Decrypts a message encrypted with encryptMessage
 * @param {string} encryptedData - The encrypted text as JSON string
 * @returns {string} - Decrypted plain text message
 */
export const decryptMessage = (encryptedData) => {
  if (!encryptedData || !ENCRYPTION_KEY) {
    return encryptedData;
  }

  try {
    // Parse the encrypted data
    const { iv, ciphertext, authTag } = JSON.parse(encryptedData);

    // Create decipher using AES-256-GCM
    const decipher = crypto.createDecipheriv(
      "aes-256-gcm",
      Buffer.from(ENCRYPTION_KEY, "hex"),
      Buffer.from(iv, "hex")
    );

    // Set the authentication tag
    decipher.setAuthTag(Buffer.from(authTag, "hex"));

    // Decrypt the message
    let decrypted = decipher.update(ciphertext, "hex", "utf8");
    decrypted += decipher.final("utf8");

    return decrypted;
  } catch (error) {
    console.error("Decryption error:", error);
    throw new Error("Failed to decrypt message");
  }
};
