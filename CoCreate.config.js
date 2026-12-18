module.exports = {
    "organizationId": "",
    "key": "",
    "host": "",
    "sources": [
        {
            "array": "files",
            "object": {
                "name": "index.html",
                "path": "/docs/dynamodb",
                "pathname": "/docs/dynamodb/index.html",
                "src": "{{./docs/index.html}}",
                "host": [
                    "*"
                ],
                "directory": "dynamodb",
                "content-type": "text/html",
                "public": "true"
            }
        }
    ]
};