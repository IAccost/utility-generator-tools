import chalk from "chalk";
const mainPrompt= [
    {
        name: "select",
        description: chalk.yellow("Select the tool you want to use (1- QRCODE or 2-Password Generator)"),
        pattern: /^(1|2)$/,
        message: chalk.red("Please enter 1 or 2"),
        required: true
    }
]

export { mainPrompt };