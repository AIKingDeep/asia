import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import http from 'http';

// Create MCP server
const server = new Server({
  name: 'example-mcp-server',
  version: '1.0.0',
}, {
  capabilities: {
    tools: {},
  },
});

// Define tool schemas
const addSchema = {
  name: 'add',
  description: 'Add two numbers together',
  inputSchema: {
    type: 'object',
    properties: {
      a: { type: 'number', description: 'First number' },
      b: { type: 'number', description: 'Second number' },
    },
    required: ['a', 'b'],
  },
  outputSchema: {
    type: 'object',
    properties: {
      result: { type: 'number' },
    },
  },
};

const greetSchema = {
  name: 'greet',
  description: 'Get a greeting message',
  inputSchema: {
    type: 'object',
    properties: {
      name: { type: 'string', description: 'Name to greet' },
    },
    required: ['name'],
  },
};

// Tool handlers
server.setRequestHandler('tools/list', async () => ({
  tools: [addSchema, greetSchema],
}));

server.setRequestHandler('tools/call', async ({ params }) => {
  switch (params.name) {
    case 'add':
      return {
        content: [{
          type: 'text',
          text: String(params.arguments.a + params.arguments.b),
        }],
      };
    case 'greet':
      return {
        content: [{
          type: 'text',
          text: `Hello, ${params.arguments.name}! Welcome to MCP Server.`,
        }],
      };
    default:
      throw new Error(`Unknown tool: ${params.name}`);
  }
});

// Start HTTP server for browser testing
const PORT = 3000;
const serverHTTP = http.createServer(async (req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok' }));
  } else if (req.url === '/tools') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify([addSchema, greetSchema]));
  } else {
    res.writeHead(404);
    res.end('Not found');
  }
});

// Initialize MCP with HTTP transport
import { SSEServerTransport } from '@modelcontextprotocol/sdk/server/sse.js';

let transport: SSEServerTransport | null = null;

server.setRequestHandler('initialize', async () => ({
  capabilities: {
    tools: {},
  },
}));

transport = new SSEServerTransport('/sse', server);

// Start HTTP server
serverHTTP.listen(PORT, () => {
  console.log(`MCP Server running on http://localhost:${PORT}`);
  console.log(`SSE endpoint: http://localhost:${PORT}/sse`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\nShutting down...');
  serverHTTP.close();
  process.exit(0);
});
