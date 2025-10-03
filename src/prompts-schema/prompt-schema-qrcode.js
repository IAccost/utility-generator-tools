import chalk from "chalk";

const promptQRCode = [
    {
        name: "link",
        description: chalk.yellow("Enter the link or text for the QR code"),
    },
    {
        name:"type",
        description: chalk.yellow("Select the type of QR code (1- NORMAL, 2- TERMINAL)"),
        pattern: /^(1|2)$/,
        message: chalk.red.italic("Please enter 1 or 2"),
        required: true
    }

]

export { promptQRCode };