const fs = require('fs/promises');
const path = require('path');

const rootPath = process.cwd();

const operations = ['create', 'read'];

async function exists(filePath) {
    try {
        await fs.access(filePath);
        return true;
    } catch {
        return false;
    }
}

async function createFile(filePath, fileName, text, fileExists) {
    await fs.writeFile(filePath, text);
    if (fileExists) {
        return { statusCode: 200, result: `${fileName} was updated` };
    }

    return { statusCode: 201, result: `${fileName} was created` };
}

async function readFile(filePath, fileExists) {
    if (!fileExists) {
        return { statusCode: 404, result: 'File not found' };
    }

    const text = await fs.readFile(filePath, 'utf8');
    return { statusCode: 200, result: text };
}

async function fileOperation(requestBody) {
    const { operation, filename, text } = requestBody

    if (!operations.includes(operation)) {
        return { statusCode: 400, result: 'Operation unknown' };
    }

    if (!filename) {
        return { statusCode: 400, result: 'Invalid arguments' };
    }

    if (operation === 'create' && typeof text !== 'string') {
        return { statusCode: 400, result: 'Invalid arguments' };
    }

    const filePath = path.join(rootPath, filename);
    const fileExists = await exists(filePath);

    switch (operation) {
        case 'create':
            return createFile(filePath, filename, text, fileExists);
        case 'read':
            return readFile(filePath, fileExists);
    }
}

module.exports = { fileOperation };
