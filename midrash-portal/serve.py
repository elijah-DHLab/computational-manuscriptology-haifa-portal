#!/usr/bin/env python3
"""Local test server:  python serve.py  ->  http://localhost:8800  (needed for the Yalkut tools, which fetch JSON)."""
import http.server, socketserver, os, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
PORT = int(os.environ.get("PORT", 8800))
class H(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript", ".json": "application/json", ".md": "text/plain; charset=utf-8"}
socketserver.TCPServer.allow_reuse_address = True
with socketserver.TCPServer(("", PORT), H) as s:
    print(f"http://localhost:{PORT}"); s.serve_forever()
