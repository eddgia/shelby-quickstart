# Shelby Protocol Quickstart

Dự án này là một ví dụ mẫu (Quickstart) dựa trên bộ công cụ TypeScript SDK của [Shelby Protocol](https://docs.shelby.xyz/sdks/typescript).
Dự án được tạo tự động nhằm hỗ trợ cho quá trình tìm hiểu cách upload file lên Shelby Network.

## Yêu cầu
- Node.js (phiên bản v18 trở lên)
- Một [Aptos API Key](https://docs.shelby.xyz/sdks/typescript/acquire-api-keys)

## Cài đặt

1. Cài đặt các thư viện phụ thuộc:
   ```bash
   npm install
   ```

2. Lấy API Key và đặt vào thẻ `apiKey` trong file `index.ts`.

## Tóm tắt nội dung file `index.ts`
- Script thực hiện chức năng sinh địa chỉ ví Ed25519 Account trên Aptos.
- Khởi tạo kết nối với Shelby thông qua `ShelbyNodeClient`.
- Tạo thử nghiệm một tệp cơ bản.
- Sau khi được trang bị Testnet APT & ShelbyUSD, bạn có thể bỏ phần định dạng comment (/* ... */) trong file `index.ts` để upload file trực tiếp lên Shelby Network.

## Nhận Token trên mạng Testnet
- **APT Token (Dùng trả phí mạng Aptos):** [Aptos Faucet](https://aptos.dev/network/faucet)
- **ShelbyUSD Token (Phí upload trên mạng Shelby):** Bằng cách kết nối với [Shelby Discord](https://discord.gg/shelbyprotocol).

## Chạy thử nghiệm
Để xem demo khởi tạo tài khoản, hãy gõ:
```bash
npm start
``` 

## Tìm hiểu thêm
- Tham khảo tài liệu hoàn chỉnh tại [Shelby Protocol Docs](https://docs.shelby.xyz/).
