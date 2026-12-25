#!/usr/bin/env python3
"""Serve the mirrored site locally.

    python3 serve.py              minified build, as downloaded   (code/)
    python3 serve.py expanded     formatted, readable build        (unminified/)
    python3 serve.py expanded 9000   ... on another port

Unlike `python3 -m http.server`, this accepts many connections at once
(the page asks for over a hundred scripts together) and answers byte-range
requests, which the game uses to read single pictures out of its .crate packs.
"""
import os
import re
import sys
from functools import partial
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

HERE = os.path.dirname(os.path.abspath(__file__))


class Handler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript",
        ".json": "application/json",
        ".avif": "image/avif",
        ".gz": "application/gzip",
        ".crate": "application/octet-stream",
        ".bin": "application/octet-stream",
    }

    def end_headers(self):
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def send_head(self):
        self.range = None
        wanted = re.fullmatch(r"bytes=(\d*)-(\d*)", self.headers.get("Range", "").strip())
        path = self.translate_path(self.path)
        if not wanted or not os.path.isfile(path):
            return super().send_head()
        size = os.path.getsize(path)
        first, last = wanted.groups()
        if first == "" and last == "":
            return super().send_head()
        if first == "":  # the last N bytes
            start, end = max(0, size - int(last)), size - 1
        else:
            start, end = int(first), min(int(last) if last else size - 1, size - 1)
        if start > end or start >= size:
            self.send_response(HTTPStatus.REQUESTED_RANGE_NOT_SATISFIABLE)
            self.send_header("Content-Range", f"bytes */{size}")
            self.send_header("Content-Length", "0")
            self.end_headers()
            return None
        f = open(path, "rb")
        f.seek(start)
        self.range = (start, end)
        self.send_response(HTTPStatus.PARTIAL_CONTENT)
        self.send_header("Content-Type", self.guess_type(path))
        self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.send_header("Content-Length", str(end - start + 1))
        self.end_headers()
        return f

    def copyfile(self, source, outputfile):
        if not self.range:
            return super().copyfile(source, outputfile)
        left = self.range[1] - self.range[0] + 1
        while left > 0:
            chunk = source.read(min(65536, left))
            if not chunk:
                break
            outputfile.write(chunk)
            left -= len(chunk)

    def log_message(self, fmt, *args):
        if os.environ.get("SERVE_LOG"):
            super().log_message(fmt, *args)


class Server(ThreadingHTTPServer):
    request_queue_size = 256
    daemon_threads = True


def main():
    args = sys.argv[1:]
    expanded = bool(args) and args[0] == "expanded"
    if expanded:
        args = args[1:]
    port = int(args[0]) if args else 8765
    root = os.path.join(HERE, "expanded") if expanded else HERE
    server = Server(("127.0.0.1", port), partial(Handler, directory=root))
    kind = "expanded (unminified/)" if expanded else "minified (code/)"
    print(f"Serving the {kind} build at http://127.0.0.1:{port}/  (Ctrl+C to stop)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
