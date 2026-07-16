@echo off
cd "c:\Users\vaish\OneDrive\Desktop\Java Script\Backend\Project01\frontend"
taskkill /F /IM node.exe
timeout /t 2
npm run dev
