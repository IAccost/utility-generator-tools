import prompt from "prompt";
import { promptQRCode } from "../../prompts-schema/prompt-schema-qrcode.js";
import { handle } from "./handle.js";

async function createQRCode(params) {
    // Implementation for creating a QR code
    prompt.get(promptQRCode, handle);
    prompt.start();

}

export { createQRCode };