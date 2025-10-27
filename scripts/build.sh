#!/bin/bash

# 量策智投构建脚本

echo "=================================="
echo "   量策智投 - 生产环境构建"
echo "=================================="
echo ""

# 清理旧的构建
if [ -d "dist" ]; then
    echo "清理旧的构建文件..."
    rm -rf dist
    echo ""
fi

# 运行构建
echo "正在构建项目..."
npm run build

if [ $? -eq 0 ]; then
    echo ""
    echo "=================================="
    echo "   构建成功！"
    echo "=================================="
    echo ""
    echo "构建产物位于 dist/ 目录"
    echo "可以使用以下命令预览:"
    echo "  npm run preview"
    echo ""
    echo "或部署到生产服务器"
    echo ""
else
    echo ""
    echo "=================================="
    echo "   构建失败"
    echo "=================================="
    echo ""
    exit 1
fi

