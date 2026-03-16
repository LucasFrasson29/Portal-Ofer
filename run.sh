#!/bin/bash

# ==========================================
# GESTOR - INICIADOR DO SERVIDOR
# ==========================================

echo ""
echo ""
echo "  ╔════════════════════════════════════════╗"
echo "  ║     GESTOR - PORTAL ADMINISTRATIVO     ║"
echo "  ║          INICIADOR DE SERVIDOR         ║"
echo "  ╚════════════════════════════════════════╝"
echo ""
echo ""

# Verificar se Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "[ERRO] Node.js não foi encontrado!"
    echo ""
    echo "Por favor, instale Node.js em: https://nodejs.org"
    echo ""
    read -p "Pressione Enter para sair..."
    exit 1
fi

# Verificar versão do Node.js
NODE_VERSION=$(node --version)
echo "[OK] Node.js $NODE_VERSION detectado"
echo ""

# Verificar se node_modules existe
if [ ! -d "node_modules" ]; then
    echo "[INFO] Instalando dependências (primeira execução)..."
    npm install
    if [ $? -ne 0 ]; then
        echo "[ERRO] Falha ao instalar dependências"
        read -p "Pressione Enter para sair..."
        exit 1
    fi
    echo "[OK] Dependências instaladas com sucesso!"
    echo ""
fi

# Iniciar o servidor
echo "[INFO] Iniciando servidor..."
echo ""
echo "────────────────────────────────────────"
npm start
echo "────────────────────────────────────────"
echo ""
