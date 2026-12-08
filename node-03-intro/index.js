const dotenv = require("dotenv");

dotenv.config();

function getNameFromArgs() {
    const args = process.argv.slice(2);
    const index = args.indexOf("--name");
    if (index === -1) {
      return "";
    }
    return args[index + 1] || "";
}

function sayHello() {
    const name = getNameFromArgs() || process.env.NAME || "unknown user";
    console.log(`Hello ${name}!`);
}

sayHello();