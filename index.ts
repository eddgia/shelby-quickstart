import { Network, Account } from "@aptos-labs/ts-sdk";
import { ShelbyNodeClient } from "@shelby-protocol/sdk/node";
import fs from "fs/promises";

async function main() {
  console.log("Starting Shelby Quickstart...");

  // Tạo tài khoản Ed25519 mới
  const account = Account.generate();
  console.log("Generated new account address:", account.accountAddress.toString());

  // Cấu hình client
  const config = {
    network: Network.TESTNET,
    // LƯU Ý: Thay thế bằng API KEY của bạn lấy từ Aptos/Shelby
    apiKey: "YOUR_API_KEY_HERE",
  };

  // Khởi tạo Shelby client
  const shelbyClient = new ShelbyNodeClient(config);

  // 1. Tạo file test nội dung ngẫu nhiên
  const testFileName = "shelby-test.txt";
  await fs.writeFile(testFileName, "Hello Shelby Protocol! This is a test file for the Quickstart repository.");
  console.log(`Created ${testFileName} for testing.`);

  // THÔNG BÁO QUAN TRỌNG:
  // Để upload file, tài khoản của bạn cần có 2 loại token:
  // - APT token: Dùng để trả phí gas
  //   (Lấy từ Aptos Testnet Faucet: https://aptos.dev/network/faucet)
  // - ShelbyUSD token: Dùng để trả phí upload
  //   (Tham gia Discord của Shelby để nhận testnet token)

  /*
  const blobData = await fs.readFile(testFileName);
  
  // 2. Upload file
  console.log("Uploading file to Shelby Protocol...");
  await shelbyClient.upload({
    account,
    blobData,
    blobName: "quickstart-example/shelby-test.txt",
    expirationMicros: (1000 * 60 * 60 * 24 * 30 + Date.now()) * 1000, // 30 ngày
  });
  console.log("File uploaded successfully!");
  */

  console.log("Tất cả đã sẵn sàng. Hãy nạp token (APT/ShelbyUSD), điền API Key và mở comment code upload để chạy thực tế!");
}

main().catch(console.error);
