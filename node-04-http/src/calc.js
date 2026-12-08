const operations = ['add', 'sub', 'mul', 'div'];

function isValidNumber(value) {
    return typeof value === "string" && value.trim() !== "" && Number.isFinite(Number(value));
}

function calculate(requestBody) {
    const { operation, a, b } = requestBody;
    
    if (!operations.includes(operation)) {
        return { statusCode: 400, result: 'Operation unknown' };
    }

    if (!isValidNumber(a) || !isValidNumber(b)) {
        return { statusCode: 400, result: 'Invalid arguments' };
    }

    switch (operation) {
        case 'add':
            return { statusCode: 200, result: Number(a) + Number(b) };
        case 'sub':
            return { statusCode: 200, result: Number(a) - Number(b) };
        case 'mul':
            return { statusCode: 200, result: Number(a) * Number(b) };
        case 'div': 
            if (Number(b) === 0) {
                return { statusCode: 400, result: 'Division by zero' };
            }
            
            return { statusCode: 200, result: Number(a) / Number(b) };
    }
}

module.exports = { calculate };