# SocketCraft

![alt text](image.png)

# About
SocketCraft is a low level websocket debugging and exploitation tool for game server fuzzing, catching edge cases, and assisting in creation of custom WebSocket server implementations. It comes with a simple GUI with different options to send to a server of your choice, bypassing web CORs restrictions



# Usage

From a client to server, a websocket packet is made of the following
* OpCode - specifies the data/frame type
* Payload - input data
* FIN bit - Specifies if the packet is fragmented (On) or none will follow (Off)
* Mask bit - 4 byte masked key to prevent cache poisoning. Must be enabled client --> server
* RSV1-3 bits - optional frame compression. Set to 0, not strictly needed for testing.
* Payload length - Present in byte 1 (second byte), automatically handled



For this interface, you can set opcode, payload, and FIN bit yourself, as long as choosing a server address, port, and path yourself.

The end result is a binary display of packets which can be directly pasted to send.



# Help
For OpCode help, the following frame types are permitted:


| Code | Description |
| --- | --- |
| 0x0 | **Continuation Frame:** Signal to a server for large messages that are chunked  |
| 0x1 | **Text Frame:** UTF-8 encoded data. Plaintext can go here |
| 0x2 | **Binary Frame:** Raw binary data. Can be image or file content |
| 0x8 | **Closed:** Sender declares to close connection |
| 0x9 | **Ping:** Ping server for heartbeat |
| 0xA | **Pong:**: Control frame sent in response to Ping |

Payload types can be mixed around for testing purposes.


# Limitations
* Hex dump data will not be parsed (ex. 0x2 frame) as it includes offset columns and ASCII
* Data over 65,535 bytes not yet supported at once. This is rare, however.


# Install

Run from Source:
```bash
git clone https://github.com/pdotexe/SocketCraft.git
cd SocketCraft
npm run start
```

Or install directly:

[Release](https://github.com/pdotexe/SocketCraft/releases/tag/v1.0.0)
- Unzip
- Click the exe
- Run anyway on the unsigned app popup
