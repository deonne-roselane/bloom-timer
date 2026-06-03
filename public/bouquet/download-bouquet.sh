#!/bin/bash
# Run this in your terminal to download the bouquet PNGs
DIR="$(cd "$(dirname "$0")" && pwd)"

curl -o "$DIR/bouquet-0.png" "https://www.figma.com/api/mcp/asset/87a22c66-cca4-49bb-82e1-99b9427700d9"
curl -o "$DIR/bouquet-1.png" "https://www.figma.com/api/mcp/asset/595db4a9-6f54-431d-9e96-e2df0d85f628"
curl -o "$DIR/bouquet-2.png" "https://www.figma.com/api/mcp/asset/ca727b18-39b7-4cdb-b8e6-8708caa8f928"
curl -o "$DIR/bouquet-3.png" "https://www.figma.com/api/mcp/asset/083bb84a-a639-4244-b22e-9a8f4f2a75bb"
curl -o "$DIR/bouquet-4.png" "https://www.figma.com/api/mcp/asset/f6b84b48-c149-49af-b836-f13250ecd49c"
curl -o "$DIR/bouquet-5.png" "https://www.figma.com/api/mcp/asset/873f01de-426d-4ba2-b025-e98e7cff508b"
curl -o "$DIR/bouquet-6.png" "https://www.figma.com/api/mcp/asset/eca4a022-4de2-4ba7-b111-04745cfd5029"
curl -o "$DIR/bouquet-7.png" "https://www.figma.com/api/mcp/asset/9355042e-1755-4869-944e-d1014bf5d4b2"
curl -o "$DIR/bouquet-8.png" "https://www.figma.com/api/mcp/asset/363ccf11-82e8-4843-a32d-988c7bb6274b"
curl -o "$DIR/bouquet-9.png" "https://www.figma.com/api/mcp/asset/654c94c5-3d10-4cce-b1b2-f355be28abf3"

echo "Done! Files saved to $DIR"
