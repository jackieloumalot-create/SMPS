# Secure Municipal Printing System (SMPS)

React + Vite front-end for the proposed Municipality of Bontoc printing service.

## Run
1. Extract the ZIP and open the project folder in VS Code.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open the local URL shown in the terminal.

## Scan the QR code using a phone on the same Wi-Fi
1. Start Vite with `npm run dev -- --host 0.0.0.0`.
2. On Windows, run `ipconfig` and find your computer's IPv4 address.
3. Open `http://YOUR-IP-ADDRESS:5173` on the computer.
4. Scan the QR code using a phone connected to the same Wi-Fi.

The QR code opens `/upload?shop=bontoc-central`. For access outside your Wi-Fi, deploy the website and use its public HTTPS address.

## Current scope
Landing page, shop QR code, customer file selection, basic file validation, print settings, request reference, and browser-local request tracking.

## Limitations
This is front-end only. The selected document is not uploaded, sent to a shop, or printed. Request details are stored in browser localStorage. Backend validation, secure file transfer and deletion, shop authentication, USB ingestion, and printer integration are not implemented.
