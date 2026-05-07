# MCP Server - 浏览器测试指南

## 安装依赖

```bash
cd mcp-server
npm install
```

## 启动 MCP 服务器

### 方式 1: 使用 HTTP 传输（推荐用于浏览器测试）

```bash
npm start
```

服务器将在 `http://localhost:3000` 上运行。

### 方式 2: 使用开发模式

```bash
npm run dev
```

## 浏览器测试方法

### 方法 1: 使用 MCP Inspector Web UI

MCP Inspector 提供了一个基于浏览器的测试界面：

```bash
# 在新终端中运行
npx @modelcontextprotocol/inspector http://localhost:3000/sse
```

然后打开浏览器访问 MCP Inspector 提供的 URL。

### 方法 2: 手动测试 API 端点

1. **健康检查**
   ```
   GET http://localhost:3000/health
   ```

2. **获取工具列表**
   ```
   GET http://localhost:3000/tools
   ```

### 方法 3: 使用 JavaScript 测试

在浏览器控制台中：

```javascript
// 测试健康检查
fetch('http://localhost:3000/health')
  .then(r => r.json())
  .then(console.log);

// 测试工具列表
fetch('http://localhost:3000/tools')
  .then(r => r.json())
  .then(console.log);
```

## 可用工具

### 1. add
添加两个数字

**参数:**
- `a` (number): 第一个数字
- `b` (number): 第二个数字

**示例:**
```
{"a": 5, "b": 3}
```

**返回:**
```
{"result": 8}
```

### 2. greet
获取问候消息

**参数:**
- `name` (string): 要问候的名称

**示例:**
```
{"name": "World"}
```

**返回:**
```
"Hello, World! Welcome to MCP Server."
```

## 测试示例

### 使用 curl 测试工具调用

```bash
# 测试 add 工具
curl -X POST http://localhost:3000/tools/call \
  -H "Content-Type: application/json" \
  -d '{
    "name": "add",
    "arguments": {"a": 10, "b": 5}
  }'

# 测试 greet 工具
curl -X POST http://localhost:3000/tools/call \
  -H "Content-Type: application/json" \
  -d '{
    "name": "greet",
    "arguments": {"name": "Alice"}
  }'
```

### 使用 JavaScript 测试

```javascript
// 测试 add 工具
fetch('http://localhost:3000/tools/call', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'add',
    arguments: { a: 10, b: 5 }
  })
})
.then(r => r.json())
.then(console.log);

// 测试 greet 工具
fetch('http://localhost:3000/tools/call', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'greet',
    arguments: { name: 'Alice' }
  })
})
.then(r => r.json())
.then(console.log);
```

## 构建项目

```bash
npm run build
```

## 故障排除

### 端口已被占用

如果端口 3000 已被占用，可以修改 `src/server.ts` 中的 `PORT` 常量：
```typescript
const PORT = 3001; // 或其他可用端口
```

### 模块找不到错误

确保已正确安装依赖：
```bash
npm install
```

## 更多信息

查看 [MCP Builder 技能](.claude/skills/mcp-builder/SKILL.md) 获取完整的 MCP 开发指南。
