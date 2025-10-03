import chalk from "chalk";
import handle from "./handle.js";

async function createPassword(){
    console.log(chalk.green("Creating password..."));
    const password = await handle();
    console.log(chalk.blue("Generated password: " + password));
}

export default createPassword;