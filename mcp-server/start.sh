#!/bin/bash

echo "🚀 启动 MCP Server 测试环境..."
echo ""

# 检查依赖
if [ ! -d "node_modules" ]; then
    echo "📦 安装依赖..."
    npm install
fi

# 启动服务器
echo "✅ 启动 MCP Server..."
npm start
